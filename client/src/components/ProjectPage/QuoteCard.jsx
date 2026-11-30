// src/components/ProjectPage/QuoteCard.jsx
//
// A standard testimonial card: quote mark, the quote, then the person, with
// their photo (or initials), name, title and organisation. The common pattern
// across shadcn-style testimonial blocks, built in this site's own system.
//
// `pending` shows the card with a "on its way" line instead of a quote, so the
// slot stays visible until the client's real words arrive. Never put wording
// in a client's mouth: pass a real quote, or pending.

import React from "react";
import { CheckmarkBadge01Icon } from "hugeicons-react";

const G = "#a3e635";

export default function QuoteCard({
  quote,
  name,
  role,
  org,
  photo,
  initials,
  pending = false,
  accent = G,
  /* Shorter excerpts in the client's own words, shown under the main quote
     when the full testimonial is too long for one card. */
  highlights = [],
}) {
  return (
    <figure
      className="relative overflow-hidden rounded-3xl border p-8 sm:p-12"
      style={{
        borderColor: "rgba(255,255,255,0.10)",
        background: `radial-gradient(ellipse at 0% 0%, ${accent}14 0%, transparent 50%), linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))`,
      }}
    >
      <svg aria-hidden="true" viewBox="0 0 50 36" className="h-9 w-12" fill={accent}>
        <path d="M0 36V22.6C0 9.8 6.6 2.3 19.8 0l1.9 4.6C15 6.5 11.6 10.4 11.2 16.3H20V36H0Zm27.4 0V22.6C27.4 9.8 34 2.3 47.2 0L49 4.6c-6.7 1.9-10.1 5.8-10.5 11.7h8.8V36H27.4Z" />
      </svg>

      <blockquote className="mt-7 max-w-[60ch]">
        {pending ? (
          <>
            <p className="font-['Outfit'] text-[24px] font-semibold leading-[1.35] tracking-[-0.01em] text-white sm:text-[28px]">
              {name.split(" ")[0]}'s words are on their way.
            </p>
            <p className="mt-3 text-[17px] leading-[1.7] text-white/55">
              A testimonial from the client is coming soon.
            </p>
          </>
        ) : (
          <p className="font-['Outfit'] text-[22px] font-medium leading-[1.5] tracking-[-0.01em] text-white/90 sm:text-[26px]">
            {quote}
          </p>
        )}
      </blockquote>

      {!pending && highlights.length > 0 && (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {highlights.map((h) => (
            <div key={h.label} className="border-l-2 pl-4" style={{ borderColor: `${accent}55` }}>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: accent }}>
                {h.label}
              </p>
              <p className="mt-2.5 text-[15.5px] leading-[1.65] text-white/70">“{h.text}”</p>
            </div>
          ))}
        </div>
      )}

      <figcaption className="mt-10 flex items-center gap-4 border-t border-white/8 pt-7">
        {photo ? (
          <img src={photo} alt={name} className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-white/10" />
        ) : (
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-[17px] font-bold text-[#0B0B0B]"
            style={{ background: `linear-gradient(180deg, #9BF23C, #4E9A06)` }}
          >
            {initials}
          </span>
        )}
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 text-[17px] font-semibold text-white">
            {name}
            {!pending && <CheckmarkBadge01Icon size={17} style={{ color: accent }} aria-label="Verified client" />}
          </span>
          {role && <span className="block text-[14.5px] text-white/60">{role}</span>}
          {org && <span className="block text-[14px] text-white/40">{org}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
