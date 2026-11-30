// src/components/ProjectPage/StoryTestimonial.jsx
//
// A client testimonial told as a short story: before, working together, after,
// and a recommendation, under one pull quote. That is the shape that makes a
// testimonial persuasive, so it is also the shape of the questions sent to
// the client for her own words.
//
// Styled as a speech bubble from the client's own world (ink outline, offset
// shadow, cream paper) with one of her characters standing in front of it.
//
// `draft` shows a clear ribbon. A draft is sample wording written to show the
// structure, and must never be published as the client's words.

import React from "react";
import { SHOW_DRAFTS } from "../../config/featureFlags";

const INK = "#15133a";

export default function StoryTestimonial({
  pull,
  parts = [],
  name,
  role,
  initials,
  character,
  characterAlt = "",
  accent = "#FFD12E",
  draft = false,
}) {
  // Sample wording is for review only; it is never shown as the client's words.
  // On the live site a draft shows as "on its way" instead, so the slot stays
  // visible until the real testimonial arrives.
  const pending = draft && !SHOW_DRAFTS;

  return (
    <figure className="relative">
      <div className="relative grid items-end gap-0 lg:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
        {/* the character, standing in front of the bubble's edge */}
        {character && (
          <div className="relative z-10 hidden justify-center lg:flex">
            <img src={character} alt={characterAlt} loading="lazy" className="-mr-16 h-[360px] w-auto object-contain" />
          </div>
        )}

        <div
          className="relative rounded-[28px] border-[3px] px-7 pb-8 pt-10 sm:px-12 sm:pb-10 sm:pt-12"
          style={{ background: "#FFF8E7", borderColor: INK, boxShadow: `10px 10px 0 ${INK}` }}
        >
          {/* bubble tail pointing at the character */}
          <span
            aria-hidden="true"
            className="absolute -left-[18px] bottom-16 hidden h-8 w-8 rotate-45 border-b-[3px] border-l-[3px] lg:block"
            style={{ background: "#FFF8E7", borderColor: INK }}
          />

          {draft && !pending && (
            <span className="absolute -top-4 right-6 rounded-full border-2 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em]" style={{ background: "#FF6B5B", borderColor: INK, color: "#fff" }}>
              Sample wording · awaiting the client's words
            </span>
          )}

          <span aria-hidden="true" className="block font-['Outfit'] text-[88px] font-bold leading-[0.6]" style={{ color: accent, WebkitTextStroke: `2px ${INK}` }}>
            “
          </span>

          <blockquote className="mt-4">
            <p className="font-['Outfit'] text-[26px] font-semibold leading-[1.25] tracking-[-0.02em] sm:text-[32px]" style={{ color: INK }}>
              {pending ? `${name.split(" ")[0]}'s words are on their way.` : pull}
            </p>
            {pending && (
              <p className="mt-4 text-[17px] leading-[1.65]" style={{ color: `${INK}B3` }}>
                A testimonial from the client is coming soon. Check back shortly.
              </p>
            )}

            {!pending && <div className="mt-8 grid gap-6 md:grid-cols-3">
              {parts.map((p) => (
                <div key={p.label}>
                  <p className="mb-2 inline-block rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em]" style={{ background: accent, color: INK }}>
                    {p.label}
                  </p>
                  <p className="text-[16px] leading-[1.65]" style={{ color: `${INK}D9` }}>
                    {p.text}
                  </p>
                </div>
              ))}
            </div>}
          </blockquote>

          <figcaption className="mt-9 flex items-center gap-4 border-t-2 border-dashed pt-6" style={{ borderColor: `${INK}33` }}>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] text-[18px] font-bold" style={{ background: accent, borderColor: INK, color: INK }}>
              {initials}
            </span>
            <span>
              <span className="block text-[18px] font-bold" style={{ color: INK }}>{name}</span>
              <span className="block text-[14.5px]" style={{ color: `${INK}B3` }}>{role}</span>
            </span>
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
