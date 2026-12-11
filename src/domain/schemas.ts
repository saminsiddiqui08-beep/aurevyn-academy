import { z } from "zod";
import { APPLICATION_STATUSES } from "./status";
import { GRADE_IDS, STAGE_IDS } from "./stages";

export const BD_PHONE = /^(?:\+?880|0)(?:1[3-9]\d{8}|2\d{7,8})$/;

export function cleanPhone(value: string): string {
  return value.replace(/[\s()-]/g, "");
}

const requiredText = (message: string, max = 120) =>
  z.string().trim().min(1, message).max(max, `Please keep this under ${max} characters`);

const email = z
  .string()
  .trim()
  .min(1, "Please add an email we can reply to, like name@example.com")
  .email("Please add an email we can reply to, like name@example.com");

const phone = z
  .string()
  .trim()
  .min(1, "Please add a phone number, like 01712 345678")
  .refine(
    (value) => BD_PHONE.test(cleanPhone(value)),
    "That doesn't look like a Bangladesh number. Try 01712 345678 or +880 1712 345678",
  );

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date");
const isoDateTime = z.string().datetime({ offset: true });

export const gradeIdSchema = z.enum(GRADE_IDS, { error: "Please choose a grade" });
export const stageIdSchema = z.enum(STAGE_IDS);
export const statusSchema = z.enum(APPLICATION_STATUSES);
export const roleSchema = z.enum(["parent", "student", "staff", "admin"]);
export type Role = z.infer<typeof roleSchema>;

export const contactMethodSchema = z.enum(["email", "phone", "whatsapp"], {
  error: "Choose how you'd like us to get in touch",
});

export const academicYearSchema = z.enum(["2027-28", "2028-29"], {
  error: "Choose the year your child would start",
});

export const enquiryFormSchema = z.object({
  kind: z.enum(["enquiry", "visit"]),
  guardianName: requiredText("Please tell us your name"),
  email,
  phone,
  studentName: z.string().trim().max(120).optional().or(z.literal("")),
  gradeId: gradeIdSchema,
  academicYear: academicYearSchema,
  contactMethod: contactMethodSchema,
  visitDate: z.string().optional().or(z.literal("")),
  message: z.string().trim().max(1200, "Please keep your message under 1200 characters"),
  consent: z.literal(true, { error: "Please tick the box so we can store this demo enquiry" }),
});
export type EnquiryForm = z.infer<typeof enquiryFormSchema>;

export const enquirySchema = enquiryFormSchema.extend({
  id: z.string(),
  reference: z.string(),
  createdAt: isoDateTime,
  contactStatus: z.enum(["new", "contacted", "invited"]),
  contactedAt: isoDateTime.optional(),
});
export type Enquiry = z.infer<typeof enquirySchema>;

export const studentStepSchema = z.object({
  fullName: requiredText("Please add your child's full name"),
  preferredName: z.string().trim().max(60).optional().or(z.literal("")),
  dateOfBirth: isoDate,
  gradeId: gradeIdSchema,
  academicYear: academicYearSchema,
  currentSchool: z.string().trim().max(120).optional().or(z.literal("")),
});

const guardianSchema = z.object({
  name: requiredText("Please add the guardian's name"),
  relationship: requiredText("Please add the relationship, like Mother or Uncle", 40),
  email,
  phone,
});

export const guardiansStepSchema = z.object({
  primary: guardianSchema.extend({
    address: requiredText("Please add an address. Sample data is fine here", 240),
  }),
  hasSecondary: z.boolean(),
  secondary: z
    .object({ name: z.string(), relationship: z.string(), email: z.string(), phone: z.string() })
    .partial()
    .optional(),
});

export const guardiansStepRefined = guardiansStepSchema.superRefine((value, ctx) => {
  if (!value.hasSecondary) return;
  const result = guardianSchema.safeParse(value.secondary ?? {});
  if (!result.success) {
    for (const issue of result.error.issues) {
      ctx.addIssue({ ...issue, path: ["secondary", ...issue.path] } as never);
    }
  }
});

export const educationStepSchema = z.object({
  school: z.string().trim().max(120).optional().or(z.literal("")),
  currentGrade: z.string().trim().max(40).optional().or(z.literal("")),
  notes: z.string().trim().max(800).optional().or(z.literal("")),
  transfer: z.string().trim().max(400).optional().or(z.literal("")),
});

export const additionalStepSchema = z.object({
  interests: z.array(z.string()).max(12),
  notes: z.string().trim().max(800).optional().or(z.literal("")),
  documents: z.array(z.string()),
});

export const reviewStepSchema = z.object({
  confirmAccuracy: z.literal(true, { error: "Please confirm the details are accurate" }),
});

export const applicationFormSchema = z.object({
  student: studentStepSchema,
  guardians: guardiansStepSchema,
  education: educationStepSchema,
  additional: additionalStepSchema,
  review: reviewStepSchema,
});
export type ApplicationForm = z.infer<typeof applicationFormSchema>;

export const historyEntrySchema = z.object({
  id: z.string(),
  at: isoDateTime,
  from: statusSchema.nullable(),
  to: statusSchema,
  actor: z.string(),
  note: z.string().optional(),
});

export const internalNoteSchema = z.object({
  id: z.string(),
  at: isoDateTime,
  author: z.string(),
  text: z.string().min(1),
});

type DraftGuardians = {
  primary?: Partial<z.infer<typeof guardiansStepSchema>["primary"]>;
  hasSecondary?: boolean;
  secondary?: Partial<z.infer<typeof guardiansStepSchema>["primary"]>;
};

function draftPart<T>() {
  return z.custom<T>(
    (value) => typeof value === "object" && value !== null && !Array.isArray(value),
    "Draft section must be an object",
  );
}

export const submittedFormSchema = z.object({
  student: studentStepSchema,
  guardians: guardiansStepRefined,
  education: educationStepSchema,
  additional: additionalStepSchema,
  review: reviewStepSchema,
});

export const applicationSchema = z.object({
  id: z.string(),
  reference: z.string(),
  status: statusSchema,
  createdAt: isoDateTime,
  updatedAt: isoDateTime,
  submittedAt: isoDateTime.optional(),
  step: z.number().int().min(0).max(4),
  madeInThisBrowser: z.boolean(),
  followUp: z.boolean(),
  form: z.object({
    student: draftPart<Partial<z.infer<typeof studentStepSchema>>>(),
    guardians: draftPart<DraftGuardians>(),
    education: draftPart<Partial<z.infer<typeof educationStepSchema>>>(),
    additional: draftPart<Partial<z.infer<typeof additionalStepSchema>>>(),
    review: draftPart<{ confirmAccuracy?: boolean }>(),
  }),
  history: z.array(historyEntrySchema),
  notes: z.array(internalNoteSchema),
});
export type Application = z.infer<typeof applicationSchema>;

export const audienceSchema = z.enum(["public", "parents", "students", "staff", "class"]);
export type Audience = z.infer<typeof audienceSchema>;

export const announcementSchema = z.object({
  id: z.string(),
  title: requiredText("Give the announcement a title", 120),
  body: requiredText("Write a short message", 1200),
  audience: audienceSchema,
  classId: z.string().optional(),
  published: z.boolean(),
  date: isoDateTime,
  author: z.string(),
});
export type Announcement = z.infer<typeof announcementSchema>;

export const eventCategorySchema = z.enum([
  "Admissions",
  "Community",
  "Arts",
  "Sport",
  "Learning",
  "Celebration",
]);

export const eventSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: requiredText("Give the event a title", 120),
  summary: requiredText("Add a one-line summary", 240),
  body: z.string().max(2400),
  category: eventCategorySchema,
  start: isoDateTime,
  end: isoDateTime,
  location: requiredText("Where is it happening?", 120),
  audience: audienceSchema,
  classId: z.string().optional(),
  published: z.boolean(),
  image: z.string().optional(),
});
export type SchoolEvent = z.infer<typeof eventSchema>;

export const storyCategorySchema = z.enum(["News", "Stories", "Student projects", "Community"]);

export const storySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  category: storyCategorySchema,
  excerpt: z.string(),
  body: z.array(z.string()),
  date: isoDateTime,
  image: z.string(),
  author: z.string(),
  readMinutes: z.number(),
});
export type Story = z.infer<typeof storySchema>;

export const assignmentSchema = z.object({
  id: z.string(),
  classId: z.string(),
  subject: requiredText("Add the subject", 60),
  title: requiredText("Give the assignment a title", 120),
  description: requiredText("Describe what students should do", 1200),
  due: isoDateTime,
  createdAt: isoDateTime,
  createdBy: z.string(),
  completions: z.record(z.string(), z.boolean()),
});
export type Assignment = z.infer<typeof assignmentSchema>;

export const learningStageSchema = z.object({
  id: stageIdSchema,
  slug: z.string(),
  name: z.string(),
  ages: z.string(),
  gradeRange: z.string(),
  headline: z.string(),
  summary: z.string(),
  intro: z.string(),
  goals: z.array(z.string()),
  howWeTeach: z.string(),
  experiences: z.array(z.object({ title: z.string(), text: z.string() })),
  spaces: z.array(z.string()),
  day: z.array(z.object({ time: z.string(), text: z.string() })),
  image: z.string(),
});
export type LearningStage = z.infer<typeof learningStageSchema>;

export const leaderSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  bio: z.string(),
  image: z.string(),
});
export type Leader = z.infer<typeof leaderSchema>;

export const siteContentSchema = z.object({
  id: z.literal("site"),
  stripEnabled: z.boolean(),
  stripText: z.string().max(160),
  stripLink: z.string(),
  featuredStoryIds: z.array(z.string()).max(3),
  admissionsNotice: z.string().max(400),
});
export type SiteContent = z.infer<typeof siteContentSchema>;

export const studentSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  gradeId: gradeIdSchema,
  classId: z.string(),
  guardianIds: z.array(z.string()),
  clubIds: z.array(z.string()),
});
export type Student = z.infer<typeof studentSchema>;

export const guardianRecordSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  studentIds: z.array(z.string()),
});
export type Guardian = z.infer<typeof guardianRecordSchema>;

export const staffSchema = z.object({
  id: z.string(),
  name: z.string(),
  title: z.string(),
  subject: z.string(),
  classIds: z.array(z.string()),
});
export type StaffProfile = z.infer<typeof staffSchema>;

export const classGroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  gradeId: gradeIdSchema,
  teacherId: z.string(),
  room: z.string(),
});
export type ClassGroup = z.infer<typeof classGroupSchema>;

export const timetableEntrySchema = z.object({
  id: z.string(),
  classId: z.string(),
  weekday: z.number().int().min(0).max(6),
  start: z.string(),
  end: z.string(),
  subject: z.string(),
  teacher: z.string(),
  room: z.string(),
});
export type TimetableEntry = z.infer<typeof timetableEntrySchema>;

export const resourceSchema = z.object({
  id: z.string(),
  classId: z.string(),
  title: z.string(),
  kind: z.enum(["Reading", "Video", "Worksheet", "Tool"]),
  description: z.string(),
});
export type LearningResource = z.infer<typeof resourceSchema>;

export const clubSchema = z.object({
  id: z.string(),
  name: z.string(),
  when: z.string(),
  description: z.string(),
});
export type Club = z.infer<typeof clubSchema>;

export const attendanceSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  term: z.string(),
  present: z.number(),
  possible: z.number(),
  late: z.number(),
});
export type AttendanceSummary = z.infer<typeof attendanceSchema>;

export const progressSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  updated: isoDateTime,
  strengths: z.array(z.string()),
  nextSteps: z.array(z.string()),
  areas: z.array(z.object({ name: z.string(), note: z.string(), level: z.number().min(1).max(4) })),
});
export type ProgressSummary = z.infer<typeof progressSchema>;

export const demoAccountSchema = z.object({
  id: z.string(),
  role: roleSchema,
  name: z.string(),
  personId: z.string(),
  description: z.string(),
});
export type DemoAccount = z.infer<typeof demoAccountSchema>;
