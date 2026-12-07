"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";

/** Share links that need no third-party scripts, plus copy-link. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const targets = [
    { name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: FaWhatsapp },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: FaLinkedinIn },
    { name: "X", href: `https://x.com/intent/post?url=${u}&text=${t}`, icon: FaXTwitter },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: FaFacebookF },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the share links still work */
    }
  };

  const btn =
    "grid size-10 place-items-center rounded-full border border-tertiary bg-white text-secondary transition-colors hover:border-primary/40 hover:text-primary";

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {targets.map(({ name, href, icon: Icon }) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer" className={btn} aria-label={`Share on ${name} (opens in a new tab)`}>
            <Icon className="size-4" />
          </a>
        </li>
      ))}
      <li>
        <button type="button" onClick={copy} className={btn} aria-label={copied ? "Link copied" : "Copy link"}>
          {copied ? <Check className="size-4 text-emerald-600" /> : <Link2 className="size-4" />}
        </button>
      </li>
      <li aria-live="polite" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </li>
    </ul>
  );
}
