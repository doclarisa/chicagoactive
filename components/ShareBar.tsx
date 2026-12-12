"use client";

import { useState } from "react";

// Big, plainly-labeled buttons rather than icon-only ones -- this site's
// audience skews 55+, and an unlabeled icon row is exactly the kind of
// "I don't know what that does" friction worth avoiding. Email and
// Facebook need no JS at all; only Copy Link and Print do, so this is the
// smallest possible client-side slice of an otherwise server-rendered page.
const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border-2 border-flag-blue-ink bg-white px-5 text-base font-bold text-flag-blue-ink no-underline transition-colors hover:bg-flag-blue-tint";

export default function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API can be unavailable (older browser, permissions) --
      // the link is still right there in the browser's address bar.
    }
  }

  const mailHref = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n\n${url}`)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  return (
    <div className="mt-8 rounded-card bg-card p-5 shadow-sm ring-1 ring-black/5 print:hidden">
      <p className="text-lg font-bold text-ink">Share this page</p>
      <p className="mt-1 text-base text-ink-muted">
        Send it to a friend, post it, or print it out for the fridge.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={mailHref} className={buttonClass}>
          <span aria-hidden="true">✉️</span> Email
        </a>
        <a href={facebookHref} target="_blank" rel="noopener noreferrer" className={buttonClass}>
          <span aria-hidden="true">📘</span> Facebook
        </a>
        <button type="button" onClick={copyLink} className={buttonClass}>
          <span aria-hidden="true">🔗</span> {copied ? "Link copied!" : "Copy link"}
        </button>
        <button type="button" onClick={() => window.print()} className={buttonClass}>
          <span aria-hidden="true">🖨️</span> Print
        </button>
      </div>
    </div>
  );
}
