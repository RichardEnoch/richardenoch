// src/components/ProjectPage/ToolStack.jsx
//
// The tools behind a project, as logos with a line on what each one did.
// Dark-brand marks (black or near-black) are drawn white so they read on the
// site's dark ground.

import React from "react";
import { TOOL_ICONS } from "../../data/toolIcons";


const readable = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const lum = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 60 ? "#FFFFFF" : hex;
};

export default function ToolStack({ title = "Built with", tools = [], columns = 1 }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6 sm:p-7">
      <p className="mb-5 text-[12px] font-bold uppercase tracking-[0.2em] text-white/45">{title}</p>
      <ul className={columns === 2 ? "grid gap-x-6 gap-y-5 sm:grid-cols-2" : "space-y-4"}>
        {tools.map(({ id, role, label, img, fill }) => {
          // A tool can bring its own logo image (`img`; `fill` when the logo
          // is already a square tile). Otherwise the icon set, else a lettered tile.
          const t = img ? { label, img } : TOOL_ICONS[id] || (label ? { label, mono: true } : null);
          if (!t) return null;
          return (
            <li key={id} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
                {t.img ? (
                  <img src={t.img} alt="" aria-hidden="true" className={fill ? "h-full w-full object-cover" : "h-7 w-7 object-contain"} />
                ) : t.mono ? (
                  <span className="text-[15px] font-bold text-white/80" aria-hidden="true">
                    {t.label.slice(0, 2)}
                  </span>
                ) : (
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d={t.path} fill={readable(t.hex)} />
                  </svg>
                )}
              </span>
              <span className="pt-0.5">
                <span className="block text-[16px] font-semibold text-white">{t.label}</span>
                {role && <span className="block text-[14px] leading-[1.5] text-white/55">{role}</span>}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
