"use client";

import { Link2, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useUi } from "@/stores/ui";
import { t } from "@/i18n/en";

export function ShareActions({ title }: { title: string }) {
  const toast = useUi((s) => s.toast);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator !== "undefined" && "share" in navigator), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast(t.common.copied);
    } catch {
      toast("Couldn't copy. Try selecting the address bar instead.", "danger");
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {canShare && (
        <button
          type="button"
          className="chip"
          onClick={() => navigator.share({ title, url: window.location.href }).catch(() => {})}
        >
          <Share2 aria-hidden className="size-4" /> {t.common.share}
        </button>
      )}
      <button type="button" className="chip" onClick={copy}>
        <Link2 aria-hidden className="size-4" /> {t.common.copyLink}
      </button>
    </div>
  );
}
