"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

/** Copies the email to the clipboard — works even when no mail app is set up for mailto: links. */
export default function CopyEmail({
  email,
  label,
  copiedLabel,
}: {
  email: string;
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers / insecure contexts: fall back to a hidden textarea
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" onClick={copy} className="btn-ghost" aria-live="polite">
      {copied ? <CheckIcon width={18} height={18} /> : <CopyIcon width={18} height={18} />}
      {copied ? copiedLabel : label}
    </button>
  );
}
