"use client";

import { useState } from "react";

/** Opens the phone's share sheet; falls back to copying the link. */
export function ShareButton({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* the visitor closed the share sheet */
    }
  }
  return (
    <button type="button" className={className} onClick={share}>
      {copied ? "Link copied" : children}
    </button>
  );
}
