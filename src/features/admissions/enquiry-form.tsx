"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import {
  enquiryFormSchema,
  type EnquiryForm as EnquiryValues,
  type Enquiry,
} from "@/domain/schemas";
import { GRADES, STAGES, gradesForStage, type StageId } from "@/domain/stages";
import { repos } from "@/data/repos";
import { Field, ErrorSummary, describedBy, flattenErrors } from "@/components/forms/field";
import { useUi } from "@/stores/ui";
import { t } from "@/i18n/en";

type Kind = "enquiry" | "visit";

export function EnquiryForm({
  initialKind = "enquiry",
  allowSwitch = true,
}: {
  initialKind?: Kind;
  allowSwitch?: boolean;
}) {
  const id = useId();
  const f = t.forms.enquiry;
  const toast = useUi((s) => s.toast);
  const [done, setDone] = useState<Enquiry | null>(null);
  const [summary, setSummary] = useState<{ id: string; message: string }[]>([]);

  const form = useForm<EnquiryValues>({
    resolver: zodResolver(enquiryFormSchema),
    mode: "onTouched",
    defaultValues: {
      kind: initialKind,
      guardianName: "",
      email: "",
      phone: "",
      studentName: "",
      gradeId: "" as EnquiryValues["gradeId"],
      academicYear: "2027-28",
      contactMethod: "email",
      visitDate: "",
      message: "",
      consent: false as unknown as true,
    },
  });
  const { register, handleSubmit, formState, setValue, setFocus, control, getFieldState } = form;
  const kind = useWatch({ control, name: "kind" });
  const errors = formState.errors;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const grade = params.get("grade");
    const stage = params.get("stage") as StageId | null;
    if (grade && GRADES.some((g) => g.id === grade))
      setValue("gradeId", grade as EnquiryValues["gradeId"]);
    else if (stage && STAGES.some((s) => s.id === stage))
      setValue("gradeId", gradesForStage(stage)[0]!.id);
    if (window.location.hash === "#visit") setValue("kind", "visit");
  }, [setValue]);

  const fid = (name: string) => `${id}-${name}`;
  const ok = (name: keyof EnquiryValues) => {
    const state = getFieldState(name, formState);
    return state.isTouched && !state.invalid;
  };

  const onSubmit = handleSubmit(
    async (values) => {
      setSummary([]);
      const saved = await repos().enquiries.create(values);
      toast(f.toast);
      setDone(saved);
    },
    (errs) => {
      const list = flattenErrors(errs as Record<string, unknown>).map((e) => ({
        id: fid(e.path),
        message: e.message,
      }));
      setSummary(list);
      const first = flattenErrors(errs as Record<string, unknown>)[0];
      if (first) setFocus(first.path as keyof EnquiryValues);
    },
  );

  if (done) {
    return (
      <div
        className="enquiry-done rounded-[24px] border border-line bg-raised p-7 sm:p-10"
        role="status"
        data-testid="enquiry-done"
      >
        <p className="eyebrow text-teal-text">{f.reference}</p>
        <p
          className="mt-2 font-mono text-[1.8rem] tracking-[0.12em]"
          data-testid="enquiry-reference"
        >
          {done.reference}
        </p>
        <h3 className="display mt-6 text-display-sm">{f.doneTitle}</h3>
        <p className="mt-3 max-w-lg text-muted">
          {f.doneText(done.guardianName.split(" ")[0] ?? done.guardianName)}
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/admissions/apply" className="btn btn-primary bg-accent text-on-accent">
            <span className="btn-label">{f.apply}</span>
            <ArrowRight aria-hidden className="btn-arrow size-4" />
          </Link>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              form.reset();
              setDone(null);
            }}
          >
            <span className="btn-label">{f.another}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="enquiry-form space-y-6"
      data-testid="enquiry-form"
      aria-label={kind === "visit" ? f.submitVisit : f.submitEnquiry}
    >
      {allowSwitch && (
        <div
          role="radiogroup"
          aria-label="Type of request"
          className="inline-flex rounded-full border border-line-strong p-1"
        >
          {(["enquiry", "visit"] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={kind === value}
              onClick={() => setValue("kind", value)}
              className="chip border-0"
            >
              {value === "enquiry" ? t.pages.contact.tabs.enquiry : t.pages.contact.tabs.visit}
            </button>
          ))}
        </div>
      )}
      <ErrorSummary errors={summary} title={f.summary} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id={fid("guardianName")}
          label={f.guardianName}
          error={errors.guardianName?.message}
          valid={ok("guardianName")}
        >
          <input
            id={fid("guardianName")}
            autoComplete="name"
            className="field-input"
            aria-invalid={!!errors.guardianName}
            aria-describedby={describedBy(fid("guardianName"), errors.guardianName?.message)}
            {...register("guardianName")}
          />
        </Field>
        <Field
          id={fid("email")}
          label={f.email}
          help={f.emailHelp}
          error={errors.email?.message}
          valid={ok("email")}
        >
          <input
            id={fid("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            className="field-input"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy(fid("email"), errors.email?.message, f.emailHelp)}
            {...register("email")}
          />
        </Field>
        <Field
          id={fid("phone")}
          label={f.phone}
          help={f.phoneHelp}
          error={errors.phone?.message}
          valid={ok("phone")}
        >
          <input
            id={fid("phone")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className="field-input"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy(fid("phone"), errors.phone?.message, f.phoneHelp)}
            {...register("phone")}
          />
        </Field>
        <Field id={fid("studentName")} label={f.studentName} optional>
          <input
            id={fid("studentName")}
            autoComplete="off"
            className="field-input"
            {...register("studentName")}
          />
        </Field>
        <Field
          id={fid("gradeId")}
          label={f.grade}
          error={errors.gradeId?.message}
          valid={ok("gradeId")}
        >
          <select
            id={fid("gradeId")}
            className="field-input"
            aria-invalid={!!errors.gradeId}
            aria-describedby={describedBy(fid("gradeId"), errors.gradeId?.message)}
            {...register("gradeId")}
          >
            <option value="">{f.gradePlaceholder}</option>
            {STAGES.map((stage) => (
              <optgroup key={stage.id} label={`${stage.name} · ${stage.ages}`}>
                {gradesForStage(stage.id).map((grade) => (
                  <option key={grade.id} value={grade.id}>
                    {grade.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <Field id={fid("academicYear")} label={f.year} error={errors.academicYear?.message}>
          <select id={fid("academicYear")} className="field-input" {...register("academicYear")}>
            <option value="2027-28">2027-28 (from August 2027)</option>
            <option value="2028-29">2028-29 (from August 2028)</option>
          </select>
        </Field>
      </div>
      <fieldset>
        <legend className="mb-3 text-[0.95rem] font-medium">{f.contact}</legend>
        <div className="flex flex-wrap gap-2">
          {(["email", "phone", "whatsapp"] as const).map((method) => (
            <label
              key={method}
              className="chip cursor-pointer has-[:checked]:border-fg has-[:checked]:bg-fg has-[:checked]:text-surface has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)]"
            >
              <input
                type="radio"
                value={method}
                className="sr-only"
                {...register("contactMethod")}
              />
              {f.contactOptions[method]}
            </label>
          ))}
        </div>
      </fieldset>
      {kind === "visit" && (
        <Field id={fid("visitDate")} label={f.visitDate} help={f.visitHelp} optional>
          <input
            id={fid("visitDate")}
            type="date"
            className="field-input sm:max-w-xs"
            aria-describedby={`${fid("visitDate")}-help`}
            {...register("visitDate")}
          />
        </Field>
      )}
      <Field
        id={fid("message")}
        label={f.message}
        help={f.messageHelp}
        error={errors.message?.message}
        optional
      >
        <textarea
          id={fid("message")}
          rows={4}
          className="field-input"
          aria-invalid={!!errors.message}
          aria-describedby={describedBy(fid("message"), errors.message?.message, f.messageHelp)}
          {...register("message")}
        />
      </Field>
      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id={fid("consent")}
            type="checkbox"
            className="mt-1 size-5 shrink-0 accent-[var(--accent)]"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${fid("consent")}-error` : undefined}
            {...register("consent")}
          />
          <span className="text-[0.95rem]">{f.consent}</span>
        </label>
        {errors.consent && (
          <p id={`${fid("consent")}-error`} className="field-error mt-1.5 pl-8 text-sm text-danger">
            {errors.consent.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={formState.isSubmitting}
        className="btn btn-primary bg-accent text-on-accent"
        data-testid="enquiry-submit"
      >
        <span className="btn-label">
          {formState.isSubmitting ? f.sending : kind === "visit" ? f.submitVisit : f.submitEnquiry}
        </span>
        <ArrowRight aria-hidden className="btn-arrow size-4" />
      </button>
    </form>
  );
}
