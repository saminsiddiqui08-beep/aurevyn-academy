import type { ZodType } from "zod";
import {
  announcementSchema,
  applicationSchema,
  assignmentSchema,
  enquirySchema,
  eventSchema,
  leaderSchema,
  learningStageSchema,
  siteContentSchema,
  submittedFormSchema,
  studentSchema,
  type Announcement,
  type Application,
  type Assignment,
  type Enquiry,
  type EnquiryForm,
  type SchoolEvent,
  type SiteContent,
} from "@/domain/schemas";
import { changeStatus, type ApplicationStatus } from "@/domain/status";
import {
  makeApplicationReference,
  makeEnquiryReference,
  normaliseReference,
} from "@/domain/reference";
import { ADMISSIONS_YEAR } from "@/domain/stages";
import { buildSeed, SEED_VERSION, type CollectionName, type Seed } from "../seed";
import { IndexedDbAdapter, type StorageAdapter } from "../storage";
import { announceChange } from "../sync";

type Item<K extends CollectionName> = Seed[K][number];

const SCHEMAS: Partial<Record<CollectionName, ZodType>> = {
  applications: applicationSchema,
  enquiries: enquirySchema,
  announcements: announcementSchema,
  events: eventSchema,
  assignments: assignmentSchema,
  stages: learningStageSchema,
  leaders: leaderSchema,
  site: siteContentSchema,
  students: studentSchema,
};

export function newId(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${random}`;
}

export class DemoDatabase {
  private ready: Promise<void> | null = null;
  constructor(
    private adapter: StorageAdapter,
    private clock: () => Date = () => new Date(),
    private broadcast = true,
  ) {}

  now() {
    return this.clock();
  }

  async isSeeded(): Promise<boolean> {
    return (await this.adapter.read<number>("meta:seed-version")) === SEED_VERSION;
  }

  private ensureSeeded(): Promise<void> {
    if (!this.ready) {
      this.ready = (async () => {
        const version = await this.adapter.read<number>("meta:seed-version");
        if (version === SEED_VERSION) return;
        await this.writeSeed();
      })();
    }
    return this.ready;
  }

  private async writeSeed() {
    const seed = buildSeed(this.clock());
    await this.adapter.clear();
    for (const [name, items] of Object.entries(seed)) {
      await this.adapter.write(name, items);
    }
    await this.adapter.write("meta:seed-version", SEED_VERSION);
    await this.adapter.write("meta:seeded-at", this.clock().toISOString());
  }

  async list<K extends CollectionName>(name: K): Promise<Item<K>[]> {
    await this.ensureSeeded();
    return ((await this.adapter.read<Item<K>[]>(name)) ?? []) as Item<K>[];
  }

  async replace<K extends CollectionName>(name: K, items: Item<K>[]): Promise<void> {
    await this.ensureSeeded();
    const schema = SCHEMAS[name];
    if (schema) for (const item of items) schema.parse(item);
    await this.adapter.write(name, items);
    if (this.broadcast) announceChange(name);
  }

  async get<K extends CollectionName>(name: K, id: string): Promise<Item<K> | undefined> {
    const items = await this.list(name);
    return items.find((item) => (item as { id: string }).id === id);
  }

  async put<K extends CollectionName>(name: K, item: Item<K>): Promise<Item<K>> {
    const items = await this.list(name);
    const id = (item as { id: string }).id;
    const index = items.findIndex((existing) => (existing as { id: string }).id === id);
    const next = [...items];
    if (index === -1) next.push(item);
    else next[index] = item;
    await this.replace(name, next);
    return item;
  }

  async remove<K extends CollectionName>(name: K, id: string): Promise<void> {
    const items = await this.list(name);
    await this.replace(
      name,
      items.filter((item) => (item as { id: string }).id !== id),
    );
  }

  async reset(): Promise<void> {
    this.ready = null;
    await this.writeSeed();
    this.ready = Promise.resolve();
    if (this.broadcast) announceChange("*");
  }

  async exportAll(): Promise<Record<string, unknown>> {
    await this.ensureSeeded();
    const seed = buildSeed(this.clock());
    const out: Record<string, unknown> = { exportedAt: this.clock().toISOString() };
    for (const name of Object.keys(seed) as CollectionName[]) out[name] = await this.list(name);
    return out;
  }
}

export class ApplicationsRepo {
  constructor(private db: DemoDatabase) {}

  all() {
    return this.db.list("applications");
  }

  get(id: string) {
    return this.db.get("applications", id);
  }

  async findByReference(reference: string): Promise<Application | undefined> {
    const wanted = normaliseReference(reference);
    return (await this.all()).find((a) => a.reference === wanted && a.status !== "draft");
  }

  async startDraft(): Promise<Application> {
    const now = this.db.now().toISOString();
    const taken = (await this.all()).map((a) => a.reference);
    const draft: Application = {
      id: newId("app"),
      reference: makeApplicationReference(ADMISSIONS_YEAR.startYear, taken),
      status: "draft",
      createdAt: now,
      updatedAt: now,
      step: 0,
      madeInThisBrowser: true,
      followUp: false,
      form: { student: {}, guardians: {}, education: {}, additional: {}, review: {} },
      history: [],
      notes: [],
    };
    return this.db.put("applications", applicationSchema.parse(draft));
  }

  async latestDraft(): Promise<Application | undefined> {
    return (await this.all())
      .filter((a) => a.status === "draft" && a.madeInThisBrowser)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
  }

  async saveDraft(id: string, form: Application["form"], step: number): Promise<Application> {
    const current = await this.get(id);
    if (!current) throw new Error("Draft not found");
    const next = applicationSchema.parse({
      ...current,
      form,
      step,
      updatedAt: this.db.now().toISOString(),
    });
    return this.db.put("applications", next);
  }

  async discardDraft(id: string) {
    await this.db.remove("applications", id);
  }

  async submit(id: string): Promise<Application> {
    const current = await this.get(id);
    if (!current) throw new Error("Draft not found");
    submittedFormSchema.parse(current.form);
    const at = this.db.now();
    const next = changeStatus(current, "submitted", { actor: "Family", at, id: newId("h") });
    return this.db.put("applications", { ...next, submittedAt: at.toISOString() });
  }

  async changeStatus(id: string, to: ApplicationStatus, actor: string, note?: string) {
    const current = await this.get(id);
    if (!current) throw new Error("Application not found");
    const next = changeStatus(current, to, { actor, note, at: this.db.now(), id: newId("h") });
    return this.db.put("applications", next);
  }

  async addNote(id: string, author: string, text: string) {
    const current = await this.get(id);
    if (!current) throw new Error("Application not found");
    const note = { id: newId("note"), at: this.db.now().toISOString(), author, text };
    return this.db.put("applications", { ...current, notes: [...current.notes, note] });
  }

  async setFollowUp(id: string, followUp: boolean) {
    const current = await this.get(id);
    if (!current) throw new Error("Application not found");
    return this.db.put("applications", { ...current, followUp });
  }

  async mine(): Promise<Application[]> {
    return (await this.all()).filter((a) => a.madeInThisBrowser && a.status !== "draft");
  }
}

export class EnquiriesRepo {
  constructor(private db: DemoDatabase) {}
  all() {
    return this.db.list("enquiries");
  }
  async create(form: EnquiryForm): Promise<Enquiry> {
    const taken = (await this.all()).map((e) => e.reference);
    const enquiry = enquirySchema.parse({
      ...form,
      id: newId("enq"),
      reference: makeEnquiryReference(taken),
      createdAt: this.db.now().toISOString(),
      contactStatus: "new",
    });
    return this.db.put("enquiries", enquiry);
  }
  async setContactStatus(id: string, contactStatus: Enquiry["contactStatus"]) {
    const current = await this.db.get("enquiries", id);
    if (!current) throw new Error("Enquiry not found");
    return this.db.put("enquiries", {
      ...current,
      contactStatus,
      contactedAt: this.db.now().toISOString(),
    });
  }
}

export class AnnouncementsRepo {
  constructor(private db: DemoDatabase) {}
  all() {
    return this.db.list("announcements");
  }
  async save(input: Omit<Announcement, "id"> & { id?: string }) {
    const item = announcementSchema.parse({ ...input, id: input.id ?? newId("ann") });
    return this.db.put("announcements", item);
  }
  async setPublished(id: string, published: boolean) {
    const current = await this.db.get("announcements", id);
    if (!current) throw new Error("Announcement not found");
    return this.db.put("announcements", { ...current, published });
  }
  remove(id: string) {
    return this.db.remove("announcements", id);
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
}

export class EventsRepo {
  constructor(private db: DemoDatabase) {}
  all() {
    return this.db.list("events");
  }
  async bySlug(slug: string) {
    return (await this.all()).find((e) => e.slug === slug);
  }
  async save(input: Omit<SchoolEvent, "id" | "slug"> & { id?: string; slug?: string }) {
    const existing = await this.all();
    let slug = input.slug ?? slugify(input.title);
    if (!input.id) {
      let n = 2;
      const base = slug || "event";
      while (existing.some((e) => e.slug === slug)) slug = `${base}-${n++}`;
    }
    const item = eventSchema.parse({ ...input, id: input.id ?? newId("event"), slug });
    return this.db.put("events", item);
  }
  remove(id: string) {
    return this.db.remove("events", id);
  }
}

export class AssignmentsRepo {
  constructor(private db: DemoDatabase) {}
  all() {
    return this.db.list("assignments");
  }
  async forClass(classId: string) {
    return (await this.all())
      .filter((a) => a.classId === classId)
      .sort((a, b) => a.due.localeCompare(b.due));
  }
  async save(input: Omit<Assignment, "id" | "createdAt" | "completions"> & Partial<Assignment>) {
    const existing = input.id ? await this.db.get("assignments", input.id) : undefined;
    const item = assignmentSchema.parse({
      completions: {},
      ...existing,
      ...input,
      id: input.id ?? newId("asg"),
      createdAt: existing?.createdAt ?? this.db.now().toISOString(),
    });
    return this.db.put("assignments", item);
  }
  async setDone(id: string, studentId: string, done: boolean) {
    const current = await this.db.get("assignments", id);
    if (!current) throw new Error("Assignment not found");
    return this.db.put("assignments", {
      ...current,
      completions: { ...current.completions, [studentId]: done },
    });
  }
  remove(id: string) {
    return this.db.remove("assignments", id);
  }
}

export class ContentRepo {
  constructor(private db: DemoDatabase) {}
  async site(): Promise<SiteContent> {
    const [site] = await this.db.list("site");
    return site!;
  }
  async saveSite(site: SiteContent) {
    await this.db.replace("site", [siteContentSchema.parse(site)]);
  }
  stages() {
    return this.db.list("stages");
  }
  async saveStage(stage: Seed["stages"][number]) {
    return this.db.put("stages", learningStageSchema.parse(stage));
  }
  leaders() {
    return this.db.list("leaders");
  }
  async saveLeader(leader: Seed["leaders"][number]) {
    return this.db.put("leaders", leaderSchema.parse(leader));
  }
  stories() {
    return this.db.list("stories");
  }
}

export class SchoolRepo {
  constructor(private db: DemoDatabase) {}
  students() {
    return this.db.list("students");
  }
  classes() {
    return this.db.list("classes");
  }
  timetable() {
    return this.db.list("timetable");
  }
  clubs() {
    return this.db.list("clubs");
  }
  resources() {
    return this.db.list("resources");
  }
  attendance() {
    return this.db.list("attendance");
  }
  progress() {
    return this.db.list("progress");
  }
  accounts() {
    return this.db.list("accounts");
  }
  async setClub(studentId: string, clubId: string, member: boolean) {
    const student = await this.db.get("students", studentId);
    if (!student) throw new Error("Student not found");
    const clubIds = member
      ? Array.from(new Set([...student.clubIds, clubId]))
      : student.clubIds.filter((id) => id !== clubId);
    return this.db.put("students", { ...student, clubIds });
  }
}

export function createRepos(db: DemoDatabase) {
  return {
    db,
    applications: new ApplicationsRepo(db),
    enquiries: new EnquiriesRepo(db),
    announcements: new AnnouncementsRepo(db),
    events: new EventsRepo(db),
    assignments: new AssignmentsRepo(db),
    content: new ContentRepo(db),
    school: new SchoolRepo(db),
  };
}

export type Repos = ReturnType<typeof createRepos>;

let shared: Repos | null = null;

export function repos(): Repos {
  if (!shared) shared = createRepos(new DemoDatabase(new IndexedDbAdapter()));
  return shared;
}
