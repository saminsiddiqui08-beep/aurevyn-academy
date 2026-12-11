"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { repos } from "@/data/repos";
import { APPLICATION_REFERENCE, normaliseReference } from "@/domain/reference";
import { Field } from "@/components/forms/field";
import { t } from "@/i18n/en";

export function StatusLookup() {
  const s = t.pages.status;
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const reference = normaliseReference(value);
    if (!APPLICATION_REFERENCE.test(reference)) {
      setError(s.formatHelp);
      document.getElementById("status-ref")?.focus();
      return;
    }
    const found = await repos().applications.findByReference(reference);
    if (!found) {
      setError(s.notFound);
      document.getElementById("status-ref")?.focus();
      return;
    }
    router.push(`/admissions/application/${reference}`);
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="mt-10 flex flex-col gap-4 rounded-[24px] border border-line bg-raised p-6 sm:flex-row sm:items-start sm:p-8"
      data-testid="status-lookup"
    >
      <div className="flex-1">
        <Field id="status-ref" label={s.label} help={s.formatHelp} error={error ?? undefined}>
          <input
            id="status-ref"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(null);
            }}
            placeholder="AUR-27-K4QX"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="field-input font-mono tracking-[0.08em] uppercase"
            aria-invalid={!!error}
            aria-describedby={error ? "status-ref-error" : "status-ref-help"}
          />
        </Field>
      </div>
      <button type="submit" className="btn btn-primary bg-accent text-on-accent sm:mt-7">
        <span className="btn-label">{s.submit}</span>
        <ArrowRight aria-hidden className="btn-arrow size-4" />
      </button>
    </form>
  );
}
