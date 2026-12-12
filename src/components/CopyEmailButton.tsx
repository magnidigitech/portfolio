"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#c9c4b8] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#0c0f14] transition-colors hover:border-[#0c0f14] hover:bg-[#f1efe9] cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#0f4c5c]" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[#646b75]" aria-hidden="true" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
