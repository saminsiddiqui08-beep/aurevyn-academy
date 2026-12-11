"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useForm, useWatch, type FieldValues, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ZodType } from "zod";
import {
  additionalStepSchema,
  educationStepSchema,
  guardiansStepRefined,
  reviewStepSchema,
  studentStepSchema,
  type Application,
} from "@/domain/schemas";
import {
  STAGES,
  gradeById,
  gradeForDateOfBirth,
  gradesForStage,
  stageForGrade,
} from "@/domain/stages";
import { formatDate } from "@/domain/dates";
import { repos } from "@/data/repos";
import { Field, ErrorSummary, describedBy, flattenErrors } from "@/components/forms/field";
import { useUi } from "@/stores/ui";
import { ApplyRoute } from "./apply-route";
import { ReferenceStamp } from "./reference-stamp";
import { t } from "@/i18n/en";

const a = t.pages.apply;
type Form = Application["form"];
const STEP_KEYS = ["student", "guardians", "education", "additional", "review"] as const;
type StepKey = (typeof STEP_KEYS)[number];
const SCHEMAS: Record<StepKey, ZodType<FieldValues, FieldValues>> = {
  student: studentStepSchema as unknown as ZodType<FieldValues, FieldValues>,
  guardians: guardiansStepRefined as unknown as ZodType<FieldValues, FieldValues>,
  education: educationStepSchema as unknown as ZodType<FieldValues, FieldValues>,
  additional: additionalStepSchema as unknown as ZodType<FieldValues, FieldValues>,
  review: reviewStepSchema as unknown as ZodType<FieldValues, FieldValues>,
};

function defaultsFor(key: StepKey, form: Form): FieldValues {
  switch (key) {
    case "student":
      return {
        fullName: "",
        preferredName: "",
        dateOfBirth: "",
        gradeId: "",
        academicYear: "2027-28",
        currentSchool: "",
        ...form.student,
      };
    case "guardians":
      return {
        primary: {
          name: "",
          relationship: "",
          email: "",
          phone: "",
          address: "",
          ...form.guardians.primary,
        },
        hasSecondary: form.guardians.hasSecondary ?? false,
        secondary: {
          name: "",
          relationship: "",
          email: "",
          phone: "",
          ...form.guardians.secondary,
        },
      };
    case "education":
      return { school: "", currentGrade: "", notes: "", transfer: "", ...form.education };
    case "additional":
      return { interests: [], notes: "", documents: [], ...form.additional };
    case "review":
      return { confirmAccuracy: form.review.confirmAccuracy ?? false };
  }
}

function emptyForm(): Form {
  return { student: {}, guardians: {}, education: {}, additional: {}, review: {} };
}

export function ApplyFlow() {
  const toast = useUi((s) => s.toast);
  const [draft, setDraft] = useState<Application | null>(null);
  const [form, setForm] = useState<Form>(emptyForm);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [offer, setOffer] = useState<Application | null>(null);
  const [ready, setReady] = useState(false);
  const [submitted, setSubmitted] = useState<Application | null>(null);
  const dirtyRef = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    repos()
      .applications.latestDraft()
      .then((existing) => {
        if (existing) setOffer(existing);
        setReady(true);
      });
  }, []);

  useEffect(() => {
    const beforeUnload = (e: BeforeUnloadEvent) => {
      if (!dirtyRef.current) return;
      e.preventDefault();
    };
    const onClick = (e: MouseEvent) => {
      if (!dirtyRef.current) return;
      const link = (e.target as HTMLElement).closest("a[href]");
      if (!link || link.getAttribute("href")?.startsWith("#")) return;
      if (!window.confirm(a.leave)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  const goTo = useCallback(
    (next: number) => {
      setDirection(next > step ? 1 : -1);
      setStep(next);
      dirtyRef.current = false;
      requestAnimationFrame(() => {
        headingRef.current?.focus({ preventScroll: true });
        document
          .getElementById("apply-top")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    },
    [step],
  );

  async function persist(nextForm: Form, nextStep: number) {
    const r = repos().applications;
    let current = draft;
    if (!current) current = await r.startDraft();
    const saved = await r.saveDraft(current.id, nextForm, Math.min(nextStep, 4));
    setDraft(saved);
    setForm(nextForm);
    return saved;
  }

  async function onStepValid(values: FieldValues) {
    const key = STEP_KEYS[step]!;
    const nextForm = { ...form, [key]: values } as Form;
    if (key === "review") {
      const saved = await persist(nextForm, 4);
      const done = await repos().applications.submit(saved.id);
      dirtyRef.current = false;
      setSubmitted(done);
      toast("Application submitted");
      return;
    }
    await persist(nextForm, step + 1);
    toast(a.saved, "info");
    goTo(step + 1);
  }

  async function onBack(values: FieldValues) {
    const key = STEP_KEYS[step]!;
    const nextForm = { ...form, [key]: values } as Form;
    if (draft) await persist(nextForm, step - 1);
    else setForm(nextForm);
    goTo(step - 1);
  }

  if (!ready) return <div className="h-96" aria-busy="true" />;

  if (submitted) return <Done application={submitted} />;

  if (offer) {
    return (
      <div
        className="rounded-[24px] border border-line-strong bg-raised p-7"
        data-testid="resume-offer"
      >
        <h2 className="display text-display-sm">{a.resumeTitle}</h2>
        <p className="mt-3 text-muted">
          {a.resumeText(formatDate(offer.updatedAt, { hour: "2-digit", minute: "2-digit" }))}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-primary bg-accent text-on-accent"
            data-testid="resume-draft"
            onClick={() => {
              setDraft(offer);
              setForm(offer.form);
              setStep(offer.step);
              setOffer(null);
            }}
          >
            <span className="btn-label">{a.resume}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={async () => {
              await repos().applications.discardDraft(offer.id);
              setOffer(null);
            }}
          >
            <span className="btn-label">{a.startOver}</span>
          </button>
        </div>
      </div>
    );
  }

  const key = STEP_KEYS[step]!;
  return (
    <div id="apply-top" className="scroll-mt-28">
      <ApplyRoute current={step} />
      <div
        key={step}
        className={`apply-step mt-10 ${direction === 1 ? "from-right" : "from-left"}`}
      >
        <StepForm
          stepKey={key}
          defaults={defaultsFor(key, form)}
          form={form}
          headingRef={headingRef}
          onValid={onStepValid}
          onBack={step > 0 ? onBack : undefined}
          onDirty={(dirty) => (dirtyRef.current = dirty)}
          onEdit={(target) => goTo(target)}
        />
      </div>
    </div>
  );
}

function StepForm({
  stepKey,
  defaults,
  form,
  headingRef,
  onValid,
  onBack,
  onDirty,
  onEdit,
}: {
  stepKey: StepKey;
  defaults: FieldValues;
  form: Form;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onValid: (values: FieldValues) => Promise<void>;
  onBack?: (values: FieldValues) => Promise<void>;
  onDirty: (dirty: boolean) => void;
  onEdit: (step: number) => void;
}) {
  const id = useId();
  const methods = useForm<FieldValues>({
    resolver: zodResolver(SCHEMAS[stepKey]),
    defaultValues: defaults,
    mode: "onTouched",
  });
  const [summary, setSummary] = useState<{ id: string; message: string }[]>([]);
  const { handleSubmit, formState, getValues } = methods;

  useEffect(() => {
    onDirty(formState.isDirty);
  }, [formState.isDirty, onDirty]);

  const fid = (name: string) => `${id}-${name}`;
  const submit = handleSubmit(
    async (values) => {
      setSummary([]);
      await onValid(values);
    },
    (errors) => {
      const list = flattenErrors(errors as Record<string, unknown>);
      setSummary(list.map((e) => ({ id: fid(e.path), message: e.message })));
      requestAnimationFrame(() => {
        const first = list[0];
        if (first) document.getElementById(fid(first.path))?.focus();
      });
    },
  );

  return (
    <form noValidate onSubmit={submit} className="space-y-8" data-testid={`step-${stepKey}`}>
      <h2 ref={headingRef} tabIndex={-1} className="display text-display-md outline-none">
        {stepKey === "student"
          ? a.student.title
          : stepKey === "guardians"
            ? a.guardians.title
            : stepKey === "education"
              ? a.education.title
              : stepKey === "additional"
                ? a.additional.title
                : a.review.title}
      </h2>
      <ErrorSummary errors={summary} title={a.summary} />
      {stepKey === "student" && <StudentStep methods={methods} fid={fid} />}
      {stepKey === "guardians" && <GuardiansStep methods={methods} fid={fid} />}
      {stepKey === "education" && <EducationStep methods={methods} fid={fid} />}
      {stepKey === "additional" && <AdditionalStep methods={methods} fid={fid} />}
      {stepKey === "review" && (
        <ReviewStep methods={methods} fid={fid} form={form} onEdit={onEdit} />
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        {onBack ? (
          <button type="button" className="btn btn-secondary" onClick={() => onBack(getValues())}>
            <ArrowLeft aria-hidden className="size-4" />
            <span className="btn-label">{a.back}</span>
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          className="btn btn-primary bg-accent text-on-accent"
          disabled={formState.isSubmitting}
          data-testid="apply-next"
        >
          <span className="btn-label">
            {formState.isSubmitting ? a.saving : stepKey === "review" ? a.submit : a.next}
          </span>
          <ArrowRight aria-hidden className="btn-arrow size-4" />
        </button>
      </div>
    </form>
  );
}

type StepProps = { methods: UseFormReturn<FieldValues>; fid: (name: string) => string };

function err(methods: UseFormReturn<FieldValues>, path: string): string | undefined {
  const parts = path.split(".");
  let node: unknown = methods.formState.errors;
  for (const p of parts) node = (node as Record<string, unknown> | undefined)?.[p];
  return (node as { message?: string } | undefined)?.message;
}

function TextInput({
  methods,
  fid,
  name,
  label,
  help,
  optional,
  type = "text",
  autoComplete,
  inputMode,
}: StepProps & {
  name: string;
  label: string;
  help?: string;
  optional?: boolean;
  type?: string;
  autoComplete?: string;
  inputMode?: "email" | "tel" | "text";
}) {
  const error = err(methods, name);
  const state = methods.getFieldState(name, methods.formState);
  return (
    <Field
      id={fid(name)}
      label={label}
      help={help}
      error={error}
      optional={optional}
      valid={state.isTouched && !state.invalid && !!methods.getValues(name)}
    >
      <input
        id={fid(name)}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="field-input"
        aria-invalid={!!error}
        aria-describedby={describedBy(fid(name), error, help)}
        {...methods.register(name)}
      />
    </Field>
  );
}

function StudentStep({ methods, fid }: StepProps) {
  const dob = useWatch({ control: methods.control, name: "dateOfBirth" }) as string;
  const gradeId = useWatch({ control: methods.control, name: "gradeId" }) as string;
  const match = dob ? gradeForDateOfBirth(dob) : null;
  const s = a.student;
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <TextInput
        methods={methods}
        fid={fid}
        name="fullName"
        label={s.fullName}
        autoComplete="off"
      />
      <TextInput
        methods={methods}
        fid={fid}
        name="preferredName"
        label={s.preferredName}
        help={s.preferredHelp}
        optional
      />
      <div className="sm:col-span-2">
        <TextInput methods={methods} fid={fid} name="dateOfBirth" label={s.dob} type="date" />
        <div aria-live="polite" className="mt-2 min-h-6 text-sm" data-testid="dob-guide">
          {match?.kind === "grade" && (
            <p className="flex flex-wrap items-center gap-3">
              <span>{s.guide(match.grade.label, match.stage.name, match.age)}</span>
              {gradeId !== match.grade.id && (
                <button
                  type="button"
                  className="chip min-h-8 py-1"
                  onClick={() =>
                    methods.setValue("gradeId", match.grade.id, {
                      shouldValidate: true,
                      shouldDirty: true,
                    })
                  }
                >
                  {s.useGuide}
                </button>
              )}
            </p>
          )}
          {match?.kind === "too-young" && <p className="text-warning">{s.tooYoung}</p>}
          {match?.kind === "too-old" && <p className="text-warning">{s.tooOld}</p>}
        </div>
      </div>
      <Field id={fid("gradeId")} label={s.grade} error={err(methods, "gradeId")}>
        <select
          id={fid("gradeId")}
          className="field-input"
          aria-invalid={!!err(methods, "gradeId")}
          aria-describedby={describedBy(fid("gradeId"), err(methods, "gradeId"))}
          {...methods.register("gradeId")}
        >
          <option value="">Choose a grade</option>
          {STAGES.map((stage) => (
            <optgroup key={stage.id} label={stage.name}>
              {gradesForStage(stage.id).map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>
      <Field id={fid("academicYear")} label={s.year} error={err(methods, "academicYear")}>
        <select
          id={fid("academicYear")}
          className="field-input"
          {...methods.register("academicYear")}
        >
          <option value="2027-28">2027-28</option>
          <option value="2028-29">2028-29</option>
        </select>
      </Field>
      <div className="sm:col-span-2">
        <TextInput
          methods={methods}
          fid={fid}
          name="currentSchool"
          label={s.currentSchool}
          optional
        />
      </div>
    </div>
  );
}

function GuardiansStep({ methods, fid }: StepProps) {
  const g = a.guardians;
  const hasSecondary = useWatch({ control: methods.control, name: "hasSecondary" }) as boolean;
  return (
    <div className="space-y-10">
      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="eyebrow mb-4 text-teal-text">{g.primary}</legend>
        <TextInput
          methods={methods}
          fid={fid}
          name="primary.name"
          label={g.name}
          autoComplete="name"
        />
        <TextInput methods={methods} fid={fid} name="primary.relationship" label={g.relationship} />
        <TextInput
          methods={methods}
          fid={fid}
          name="primary.email"
          label={g.email}
          type="email"
          autoComplete="email"
          inputMode="email"
        />
        <TextInput
          methods={methods}
          fid={fid}
          name="primary.phone"
          label={g.phone}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          help={t.forms.enquiry.phoneHelp}
        />
        <div className="sm:col-span-2">
          <TextInput
            methods={methods}
            fid={fid}
            name="primary.address"
            label={g.address}
            help={g.addressHelp}
            autoComplete="street-address"
          />
        </div>
      </fieldset>
      <label className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          className="size-5 accent-[var(--accent)]"
          {...methods.register("hasSecondary")}
        />
        <span className="font-medium">{g.addSecondary}</span>
      </label>
      {hasSecondary && (
        <fieldset className="grid gap-6 sm:grid-cols-2">
          <legend className="eyebrow mb-4 text-teal-text">{g.secondary}</legend>
          <TextInput methods={methods} fid={fid} name="secondary.name" label={g.name} />
          <TextInput
            methods={methods}
            fid={fid}
            name="secondary.relationship"
            label={g.relationship}
          />
          <TextInput
            methods={methods}
            fid={fid}
            name="secondary.email"
            label={g.email}
            type="email"
            inputMode="email"
          />
          <TextInput
            methods={methods}
            fid={fid}
            name="secondary.phone"
            label={g.phone}
            type="tel"
            inputMode="tel"
          />
        </fieldset>
      )}
    </div>
  );
}

function EducationStep({ methods, fid }: StepProps) {
  const e = a.education;
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <TextInput methods={methods} fid={fid} name="school" label={e.school} optional />
      <TextInput methods={methods} fid={fid} name="currentGrade" label={e.currentGrade} optional />
      <div className="sm:col-span-2">
        <Field id={fid("notes")} label={e.notes} optional>
          <textarea
            id={fid("notes")}
            rows={4}
            className="field-input"
            {...methods.register("notes")}
          />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <TextInput
          methods={methods}
          fid={fid}
          name="transfer"
          label={e.transfer}
          help={e.transferHelp}
          optional
        />
      </div>
    </div>
  );
}

function AdditionalStep({ methods, fid }: StepProps) {
  const d = a.additional;
  const interests = (useWatch({ control: methods.control, name: "interests" }) as string[]) ?? [];
  const toggle = (value: string) => {
    const next = interests.includes(value)
      ? interests.filter((v) => v !== value)
      : [...interests, value];
    methods.setValue("interests", next, { shouldDirty: true });
  };
  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-1.5 text-[0.95rem] font-medium">{d.interests}</legend>
        <p className="mb-3 text-sm text-muted">{d.interestsHelp}</p>
        <div className="flex flex-wrap gap-2">
          {d.interestList.map((item) => (
            <button
              key={item}
              type="button"
              className="chip"
              aria-pressed={interests.includes(item)}
              onClick={() => toggle(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>
      <Field id={fid("notes")} label={d.notes} optional>
        <textarea
          id={fid("notes")}
          rows={4}
          className="field-input"
          {...methods.register("notes")}
        />
      </Field>
      <fieldset>
        <legend className="mb-1.5 text-[0.95rem] font-medium">{d.documents}</legend>
        <p className="mb-3 text-sm text-muted">{d.documentsHelp}</p>
        <div className="space-y-2.5">
          {d.documentList.map((doc) => (
            <label key={doc.id} className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                value={doc.id}
                className="size-5 accent-[var(--accent)]"
                {...methods.register("documents")}
              />
              {doc.label}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

function ReviewStep({
  methods,
  fid,
  form,
  onEdit,
}: StepProps & { form: Form; onEdit: (step: number) => void }) {
  const r = a.review;
  const v = (value: unknown) =>
    value === undefined || value === "" || (Array.isArray(value) && !value.length)
      ? r.none
      : Array.isArray(value)
        ? value.join(", ")
        : String(value);
  const grade = gradeById(form.student.gradeId ?? "");
  const docs = a.additional.documentList
    .filter((d) => form.additional.documents?.includes(d.id))
    .map((d) => d.label);
  const sections: { step: number; title: string; rows: [string, string][] }[] = [
    {
      step: 0,
      title: a.steps[0]!,
      rows: [
        [a.student.fullName, v(form.student.fullName)],
        [a.student.preferredName, v(form.student.preferredName)],
        [
          a.student.dob,
          form.student.dateOfBirth
            ? formatDate(`${form.student.dateOfBirth}T12:00:00+06:00`)
            : r.none,
        ],
        [a.student.grade, grade ? `${grade.label} · ${stageForGrade(grade.id)?.name}` : r.none],
        [a.student.year, v(form.student.academicYear)],
        [a.student.currentSchool, v(form.student.currentSchool)],
      ],
    },
    {
      step: 1,
      title: a.steps[1]!,
      rows: [
        [
          a.guardians.primary,
          `${v(form.guardians.primary?.name)} (${v(form.guardians.primary?.relationship)})`,
        ],
        [a.guardians.email, v(form.guardians.primary?.email)],
        [a.guardians.phone, v(form.guardians.primary?.phone)],
        [a.guardians.address, v(form.guardians.primary?.address)],
        ...(form.guardians.hasSecondary
          ? ([
              [
                a.guardians.secondary,
                `${v(form.guardians.secondary?.name)} (${v(form.guardians.secondary?.relationship)})`,
              ],
            ] as [string, string][])
          : []),
      ],
    },
    {
      step: 2,
      title: a.steps[2]!,
      rows: [
        [a.education.school, v(form.education.school)],
        [a.education.currentGrade, v(form.education.currentGrade)],
        [a.education.notes, v(form.education.notes)],
        [a.education.transfer, v(form.education.transfer)],
      ],
    },
    {
      step: 3,
      title: a.steps[3]!,
      rows: [
        [a.additional.interests, v(form.additional.interests)],
        [a.additional.notes, v(form.additional.notes)],
        [a.additional.documents, v(docs)],
      ],
    },
  ];
  const error = err(methods, "confirmAccuracy");
  return (
    <div className="space-y-6">
      {sections.map((section) => (
        <section
          key={section.title}
          className="rounded-[20px] border border-line bg-raised p-5 sm:p-6"
          aria-labelledby={`review-${section.step}`}
        >
          <div className="flex items-center justify-between gap-4">
            <h3 id={`review-${section.step}`} className="eyebrow text-teal-text">
              {String(section.step + 1).padStart(2, "0")} · {section.title.toUpperCase()}
            </h3>
            <button
              type="button"
              className="btn btn-secondary min-h-10 text-sm"
              onClick={() => onEdit(section.step)}
              aria-label={`${r.edit} ${section.title}`}
            >
              <span className="btn-label">{r.edit}</span>
            </button>
          </div>
          <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {section.rows.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id={fid("confirmAccuracy")}
            type="checkbox"
            className="mt-1 size-5 shrink-0 accent-[var(--accent)]"
            aria-invalid={!!error}
            aria-describedby={error ? `${fid("confirmAccuracy")}-error` : undefined}
            {...methods.register("confirmAccuracy")}
          />
          <span>{r.confirm}</span>
        </label>
        {error && (
          <p
            id={`${fid("confirmAccuracy")}-error`}
            className="field-error mt-1.5 pl-8 text-sm text-danger"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

function Done({ application }: { application: Application }) {
  const d = a.done;
  const grade = gradeById(application.form.student.gradeId ?? "");
  const first =
    (application.form.student.preferredName || application.form.student.fullName || "").split(
      " ",
    )[0] ?? "";
  return (
    <div
      className="apply-done grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center"
      data-testid="apply-done"
    >
      <ReferenceStamp reference={application.reference} />
      <div>
        <p className="eyebrow text-teal-text">{d.eyebrow}</p>
        <h2 className="display mt-4 text-display-md">{d.title}</h2>
        <p className="mt-4 max-w-xl text-lead text-muted">{d.text(first)}</p>
        <p className="mt-4 font-mono text-sm">
          {grade?.label} · {stageForGrade(grade?.id ?? "")?.name} ·{" "}
          {application.form.student.academicYear}
        </p>
        <h3 className="mt-8 font-medium">{d.next}</h3>
        <ol className="mt-3 space-y-2">
          {d.steps.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="eyebrow pt-1 text-muted">{String(index + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href={`/admissions/application/${application.reference}`}
            className="btn btn-primary bg-accent text-on-accent"
            data-testid="open-status"
          >
            <span className="btn-label">{d.status}</span>
            <ArrowRight aria-hidden className="btn-arrow size-4" />
          </Link>
          <Link href="/admissions" className="btn btn-secondary">
            <span className="btn-label">{d.home}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
