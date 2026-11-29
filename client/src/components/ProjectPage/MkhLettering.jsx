// src/components/ProjectPage/MkhLettering.jsx
//
// Type in Richard's Mary Kids Hub headline lettering. The same glyphs and the
// same renderer the site uses for every headline, so what a visitor types here
// looks exactly like a heading on marykidshub.com.

import React, { useMemo, useState } from "react";
import { letter } from "../../lib/mkhLettering";

const FILLS = [
  { name: "Yellow", c: "#FFD12E" },
  { name: "Blue", c: "#3D7BFF" },
  { name: "Purple", c: "#8B5CF6" },
  { name: "Orange", c: "#FF8A1F" },
  { name: "Green", c: "#3FBF4A" },
];

const CSS = `
.mkhL{display:flex;flex-wrap:wrap;gap:.14em .36em;line-height:0;font-size:clamp(40px,7vw,88px)}
.mkhL svg{display:block;overflow:visible;height:1.573em;margin:-.14em -.09em -.24em;flex:none}
.mkhL .k path{fill:#15133a;stroke:#15133a;stroke-width:48;stroke-linejoin:round}
.mkhL .w path{fill:#fff;stroke:#fff;stroke-width:30;stroke-linejoin:round}
.mkhL .f path{fill:var(--lf,#FFD12E)}
`;

export default function MkhLettering() {
  const [text, setText] = useState("Read. Grow. Rise.");
  const [fill, setFill] = useState(FILLS[0].c);
  const html = useMemo(() => letter(text || " ").html, [text]);

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10">
      <style>{CSS}</style>
      <div
        className="flex min-h-[260px] items-center justify-center px-6 py-14 sm:px-12"
        style={{
          background: "#BFE3FF",
          backgroundImage: "radial-gradient(rgba(21,19,58,.09) 1.5px, transparent 1.5px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div
          className="mkhL justify-center"
          style={{ "--lf": fill }}
          role="img"
          aria-label={text}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t border-white/10 bg-[#0B0E13] px-5 py-4 sm:px-6">
        <label className="sr-only" htmlFor="mkh-type">
          Type a headline
        </label>
        <input
          id="mkh-type"
          value={text}
          maxLength={28}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something"
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[16px] text-white outline-none focus:border-[#a3e635]/60"
        />
        <div className="flex gap-2">
          {FILLS.map((f) => (
            <button
              key={f.c}
              type="button"
              onClick={() => setFill(f.c)}
              aria-label={`${f.name} fill`}
              className="h-8 w-8 rounded-full border-2 transition"
              style={{ background: f.c, borderColor: fill === f.c ? "#fff" : "transparent" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
