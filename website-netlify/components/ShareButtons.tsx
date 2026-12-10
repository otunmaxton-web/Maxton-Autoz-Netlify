"use client";

import { useEffect, useState } from "react";
import { Check, Facebook, Link2, Mail, MessageCircle, Share2 } from "lucide-react";

const chip =
  "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium text-ink hover:border-ink/30 hover:bg-surface";

/** Share options for a vehicle page: device share sheet, copy link, WhatsApp, Facebook and email. */
export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);

  // The device share sheet only exists in some browsers, so it is checked after loading.
  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  async function share() {
    try {
      await navigator.share({ title, url });
    } catch {
      // The visitor closed the share sheet. Nothing to do.
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link", url);
    }
  }

  const text = encodeURIComponent(`${title} ${url}`);

  return (
    <section aria-labelledby="share-title" data-testid="share-buttons">
      <h2 id="share-title" className="font-display text-xl font-extrabold tracking-tight text-ink">
        Share this vehicle
      </h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {canShare && (
          <button type="button" onClick={share} className={chip} data-testid="share-native">
            <Share2 size={16} aria-hidden="true" />
            Share
          </button>
        )}
        <button type="button" onClick={copy} className={chip} data-testid="share-copy">
          {copied ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}
          <span role="status" aria-live="polite">
            {copied ? "Link copied" : "Copy link"}
          </span>
        </button>
        <a
          href={`https://wa.me/?text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          className={chip}
          data-testid="share-whatsapp"
        >
          <MessageCircle size={16} aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={chip}
          data-testid="share-facebook"
        >
          <Facebook size={16} aria-hidden="true" />
          Facebook
        </a>
        <a
          href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`}
          className={chip}
          data-testid="share-email"
        >
          <Mail size={16} aria-hidden="true" />
          Email
        </a>
      </div>
    </section>
  );
}
