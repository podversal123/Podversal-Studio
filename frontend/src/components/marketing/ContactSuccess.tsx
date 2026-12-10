"use client";

import { useEffect, useRef } from "react";

const WHATSAPP_URL =
  "https://wa.me/917827882058?text=" +
  encodeURIComponent("Hi, I just sent an enquiry on the Podversal Studio website.");

const BUTTON = "inline-flex h-12 items-center justify-center rounded-xl px-5 text-sm font-semibold transition-colors sm:flex-1";

/** What the contact card shows once an enquiry has gone through. */
export default function ContactSuccess({ onReset }: { onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // the form this replaces is much taller, so bring the message into view
  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div ref={ref} tabIndex={-1} className="pt-3 outline-none">
      <h3 className="text-3xl font-semibold text-white">Thank you.</h3>
      <p className="mt-3 text-lg leading-relaxed text-white/65">
        We have received your message and will get back to you within a few hours.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onReset} className={BUTTON + " border border-white/15 text-white hover:bg-white/5"}>
          Send another message
        </button>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={BUTTON + " bg-[#25D366] text-[#08130c] hover:bg-[#1fbd59]"}
        >
          Message on WhatsApp
        </a>
      </div>
    </div>
  );
}
