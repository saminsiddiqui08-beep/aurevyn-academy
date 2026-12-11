"use client";

import { CalendarPlus } from "lucide-react";
import { eventToIcs, icsFileName } from "@/domain/ics";
import type { SchoolEvent } from "@/domain/schemas";
import { t } from "@/i18n/en";

export function IcsButton({
  event,
  className = "chip",
}: {
  event: SchoolEvent;
  className?: string;
}) {
  function download() {
    const blob = new Blob([eventToIcs(event)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = icsFileName(event);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <button type="button" onClick={download} className={className} data-testid="ics-download">
      <CalendarPlus aria-hidden className="size-4" /> {t.common.addToCalendar}
    </button>
  );
}
