// src/components/ProjectPage/GqssStudio.jsx
//
// A working copy of the Global QS Student Summit design studio, for the case
// study. It is the same renderer the organisers used (src/designs.js and
// src/certificate.js in the Summit project): Richard's artwork with the sample
// photo and text removed, and slots placed at the exact positions read from
// his design file. A visitor fills in a name and gets a finished design.
//
// Nothing leaves the browser. A photo someone adds is drawn on a canvas and
// never uploaded.

import React, { useEffect, useRef, useState } from "react";

const BASE = "/case-studies/gqss";
const G = "#a3e635";

/* ── templates (coordinates on the 1080×1350 artboard) ─────────────────── */

const side = (id, label) => ({
  id,
  label,
  bg: `${BASE}/designs/${id}/bg.webp`,
  overlay: `${BASE}/designs/${id}/overlay.png`,
  thumb: `${BASE}/designs/${id}/thumb.webp`,
  photo: { x: 501, y: 386, w: 471, h: 576, r: 31, frame: 12 },
  name: { x: 104, top: 422, maxWidth: 365, lines: 2, size: 70, min: 40, weight: 800, italic: true, color: "#002988", lh: 0.95, tracking: -0.035 },
  designation: { x: 107, top: 564, maxWidth: 340, lines: 3, size: 22, min: 15, weight: 500, color: "#CD3232", lh: 1.2, tracking: -0.01 },
  flag: { x: 107, y: 659, w: 101, h: 67.18, r: 12, border: "#A8B7D4", borderWidth: 0.6 },
});

const DESIGNS = {
  keynote: side("keynote", "Keynote speaker"),
  panelist: side("panelist", "Panelist"),
  moderator: side("moderator", "Moderator"),
  rep: side("rep", "Meet your Reps"),
  speaker: {
    id: "speaker",
    label: "Meet your Speaker",
    bg: `${BASE}/designs/speaker/bg.webp`,
    overlay: null,
    thumb: `${BASE}/designs/speaker/thumb.webp`,
    photo: { x: 92, y: 529, w: 270.17, h: 517, r: 23.34, frame: 10.77 },
    name: { x: 480, baseline: 409, maxWidth: 560, lines: 1, size: 59, min: 34, weight: 800, color: "#012073", stroke: "#FFFFFF", strokeWidth: 16, tracking: -0.05 },
    designation: { x: 482, baseline: 452, maxWidth: 560, lines: 1, size: 28.5, min: 18, weight: 500, color: "#CD3232", tracking: -0.02 },
    flag: { x: 375, y: 302.56, w: 80, h: 53.21, r: 9.5, border: "#FFFFFF", borderWidth: 5 },
    bio: { x: 401, top: 539, width: 608, bottom: 1032, size: 17, min: 12, weight: 600, color: "#012073", lh: 1.36, tracking: -0.005 },
  },
};

const CERT = {
  id: "certificate",
  label: "Certificate",
  bg: `${BASE}/certificate/blank.jpg`,
  art: { w: 595, h: 842 },
  name: { x: 52, baseline: 379.5, size: 50, min: 26, color: "#002988", maxWidth: 352 },
  flag: { x: 416, y: 344.383, w: 65, h: 43.2, r: 7.7, border: 3 },
};

const TABS = ["keynote", "panelist", "moderator", "rep", "speaker", "certificate"];

const COUNTRIES = [
  ["ng", "Nigeria"], ["gh", "Ghana"], ["tz", "Tanzania"], ["ke", "Kenya"],
  ["zm", "Zambia"], ["mw", "Malawi"], ["rw", "Rwanda"], ["na", "Namibia"],
  ["ug", "Uganda"], ["za", "South Africa"],
];

const SAMPLE_BIO =
  "I am a final-year quantity surveying student with an interest in cost planning and digital tools for construction. I lead my department's student association and I care about helping students across Africa learn from each other.";

/* ── drawing helpers (ported from the Summit project) ──────────────────── */

const cache = new Map();
function loadImage(src) {
  if (!src) return Promise.resolve(null);
  if (!cache.has(src)) {
    cache.set(
      src,
      new Promise((res, rej) => {
        const img = new Image();
        img.onload = () => res(img);
        img.onerror = rej;
        img.src = src;
      }),
    );
  }
  return cache.get(src);
}

let fontsReady;
function loadFonts() {
  if (!fontsReady) {
    const faces = [
      ["Gilroy", "Gilroy-Medium", { weight: "500" }],
      ["Gilroy", "Gilroy-SemiBold", { weight: "600" }],
      ["Gilroy", "Gilroy-ExtraBold", { weight: "800" }],
      ["Gilroy", "Gilroy-ExtraBoldItalic", { weight: "800", style: "italic" }],
      ["Alex Brush", "AlexBrush-Regular", { weight: "400" }],
    ];
    fontsReady = Promise.all(
      faces.map(([family, file, d]) =>
        new FontFace(family, `url(${BASE}/fonts/${file}.woff2)`, d)
          .load()
          .then((f) => document.fonts.add(f))
          .catch(() => null),
      ),
    );
  }
  return fontsReady;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function setFont(ctx, s, size) {
  ctx.font = `${s.italic ? "italic " : ""}${s.weight} ${size}px Gilroy, sans-serif`;
  if ("letterSpacing" in ctx) ctx.letterSpacing = `${(s.tracking || 0) * size}px`;
}

function wrap(ctx, text, maxWidth) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (line && ctx.measureText(t).width > maxWidth) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

function drawBlock(ctx, text, s) {
  if (!text) return;
  let lines = [];
  let size = s.size;
  for (; size >= s.min; size -= 1) {
    setFont(ctx, s, size);
    lines = wrap(ctx, text, s.maxWidth);
    if (lines.length <= s.lines && lines.every((l) => ctx.measureText(l).width <= s.maxWidth)) break;
  }
  size = Math.max(size, s.min);
  setFont(ctx, s, size);
  lines = wrap(ctx, text, s.maxWidth).slice(0, s.lines);
  const first = s.baseline ?? s.top + size * 0.7;
  ctx.lineJoin = "round";
  lines.forEach((l, i) => {
    const y = first + i * size * (s.lh || 1.1);
    if (s.stroke) {
      ctx.lineWidth = s.strokeWidth;
      ctx.strokeStyle = s.stroke;
      ctx.strokeText(l, s.x, y);
    }
    ctx.fillStyle = s.color;
    ctx.fillText(l, s.x, y);
  });
}

function drawBio(ctx, text, s) {
  const paras = String(text || "").trim().split(/\n+/).map((p) => p.trim()).filter(Boolean);
  if (!paras.length) return;
  let size = s.size;
  let layout = [];
  for (; size >= s.min; size -= 0.5) {
    ctx.font = `${s.weight} ${size}px Gilroy, sans-serif`;
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${(s.tracking || 0) * size}px`;
    const lh = size * s.lh;
    layout = paras.map((p) => wrap(ctx, p, s.width));
    const n = layout.reduce((a, p) => a + p.length, 0);
    if (s.top + size * 0.7 + (n - 1) * lh + (paras.length - 1) * lh <= s.bottom) break;
  }
  const lh = size * s.lh;
  let y = s.top + size * 0.7;
  ctx.fillStyle = s.color;
  layout.forEach((lines) => {
    lines.forEach((line, i) => {
      if (y > s.bottom) return;
      const words = line.split(" ");
      if (i === lines.length - 1 || words.length === 1) ctx.fillText(line, s.x, y);
      else {
        const wordsW = words.reduce((w, wd) => w + ctx.measureText(wd).width, 0);
        const gap = (s.width - wordsW) / (words.length - 1);
        let x = s.x;
        words.forEach((wd) => {
          ctx.fillText(wd, x, y);
          x += ctx.measureText(wd).width + gap;
        });
      }
      y += lh;
    });
    y += lh;
  });
}

function drawFlag(ctx, flag, F) {
  if (!flag) return;
  ctx.save();
  ctx.shadowColor = "rgba(1, 20, 80, 0.25)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  roundRect(ctx, F.x, F.y, F.w, F.h, F.r);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.restore();
  ctx.save();
  roundRect(ctx, F.x, F.y, F.w, F.h, F.r);
  ctx.clip();
  const s = Math.max(F.w / flag.width, F.h / flag.height);
  ctx.drawImage(flag, F.x + F.w / 2 - (flag.width * s) / 2, F.y + F.h / 2 - (flag.height * s) / 2, flag.width * s, flag.height * s);
  ctx.restore();
}

async function drawDesign(canvas, id, data, photo) {
  const D = DESIGNS[id];
  await loadFonts();
  const ctx = canvas.getContext("2d");
  canvas.width = 1080 * 1.5;
  canvas.height = 1350 * 1.5;
  ctx.setTransform(1.5, 0, 0, 1.5, 0, 0);
  const [bg, overlay, flag] = await Promise.all([
    loadImage(D.bg),
    loadImage(D.overlay).catch(() => null),
    loadImage(`${BASE}/flags/${data.code}.png`).catch(() => null),
  ]);
  ctx.drawImage(bg, 0, 0, 1080, 1350);

  const P = D.photo;
  ctx.save();
  ctx.shadowColor = "rgba(1, 20, 80, 0.28)";
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 14;
  roundRect(ctx, P.x - P.frame / 2, P.y - P.frame / 2, P.w + P.frame, P.h + P.frame, P.r + P.frame / 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.restore();
  ctx.save();
  roundRect(ctx, P.x, P.y, P.w, P.h, P.r);
  ctx.clip();
  if (photo) {
    const s = Math.max(P.w / photo.width, P.h / photo.height);
    const w = photo.width * s;
    const h = photo.height * s;
    ctx.drawImage(photo, P.x + P.w / 2 - w / 2, P.y + P.h / 2 - h / 2, w, h);
  } else {
    ctx.fillStyle = "#0152D6";
    ctx.fillRect(P.x, P.y, P.w, P.h);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.font = "700 24px Gilroy, sans-serif";
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    const t = "Your photo here";
    ctx.fillText(t, P.x + P.w / 2 - ctx.measureText(t).width / 2, P.y + P.h / 2 + 8);
  }
  ctx.restore();
  if (overlay) ctx.drawImage(overlay, 0, 0, 1080, 1350);

  ctx.textBaseline = "alphabetic";
  drawBlock(ctx, data.name, D.name);
  drawBlock(ctx, data.designation, D.designation);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  if (D.bio) drawBio(ctx, data.bio, D.bio);
  drawFlag(ctx, flag, D.flag);
}

async function drawCertificate(canvas, data) {
  await loadFonts();
  const [bg, flag] = await Promise.all([
    loadImage(CERT.bg),
    loadImage(`${BASE}/flags/${data.code}.png`).catch(() => null),
  ]);
  const k = bg.naturalWidth / CERT.art.w;
  canvas.width = bg.naturalWidth;
  canvas.height = bg.naturalHeight;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(k, 0, 0, k, 0, 0);
  ctx.drawImage(bg, 0, 0, CERT.art.w, CERT.art.h);
  const N = CERT.name;
  let size = N.size;
  for (; size > N.min; size -= 1) {
    ctx.font = `400 ${size}px "Alex Brush", cursive`;
    if (ctx.measureText(data.name).width <= N.maxWidth) break;
  }
  ctx.fillStyle = N.color;
  ctx.fillText(data.name || "Participant Name", N.x, N.baseline);
  if (flag) {
    const F = CERT.flag;
    ctx.save();
    roundRect(ctx, F.x - F.border, F.y - F.border, F.w + F.border * 2, F.h + F.border * 2, F.r + 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    roundRect(ctx, F.x, F.y, F.w, F.h, F.r);
    ctx.clip();
    const s = Math.max(F.w / flag.width, F.h / flag.height);
    ctx.drawImage(flag, F.x + F.w / 2 - (flag.width * s) / 2, F.y + F.h / 2 - (flag.height * s) / 2, flag.width * s, flag.height * s);
    ctx.restore();
  }
}

/* ── component ─────────────────────────────────────────────────────────── */

const label = (id) => (id === "certificate" ? CERT.label : DESIGNS[id].label);

export default function GqssStudio() {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState("keynote");
  const [name, setName] = useState("Amara Okafor");
  const [designation, setDesignation] = useState("President, Quantity Surveying Students' Association, University of Lagos");
  const [code, setCode] = useState("ng");
  const [bio, setBio] = useState(SAMPLE_BIO);
  const [photo, setPhoto] = useState(null);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    let live = true;
    const c = canvasRef.current;
    if (!c) return undefined;
    const data = { name, designation, code, bio };
    (tab === "certificate" ? drawCertificate(c, data) : drawDesign(c, tab, data, photo))
      .catch(() => null)
      .finally(() => live && setBusy(false));
    return () => {
      live = false;
    };
  }, [tab, name, designation, code, bio, photo]);

  const onPhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    loadImage(url).then(setPhoto).catch(() => null);
  };

  const download = () => {
    canvasRef.current?.toBlob((b) => {
      if (!b) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = `gqss-${tab}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, "image/png");
  };

  const isCert = tab === "certificate";
  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white outline-none transition focus:border-[#a3e635]/60 focus:ring-2 focus:ring-[#a3e635]/20";

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B0E13]">
      {/* template picker */}
      <div className="flex gap-2 overflow-x-auto border-b border-white/8 px-4 py-4 sm:px-6">
        {TABS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
              tab === id
                ? "border-transparent text-[#0B0B0B]"
                : "border-white/12 text-white/65 hover:border-white/30 hover:text-white"
            }`}
            style={tab === id ? { background: G } : undefined}
          >
            {label(id)}
          </button>
        ))}
      </div>

      <div className="grid gap-8 p-4 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
        {/* form */}
        <div className="order-2 space-y-5 lg:order-1">
          <div>
            <label className="mb-2 block text-[13px] font-semibold text-white/70" htmlFor="gq-name">
              Name
            </label>
            <input id="gq-name" className={field} value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
          </div>
          {!isCert && (
            <div>
              <label className="mb-2 block text-[13px] font-semibold text-white/70" htmlFor="gq-role">
                Title or role
              </label>
              <input id="gq-role" className={field} value={designation} maxLength={110} onChange={(e) => setDesignation(e.target.value)} />
            </div>
          )}
          <div>
            <label className="mb-2 block text-[13px] font-semibold text-white/70" htmlFor="gq-country">
              Country
            </label>
            <select id="gq-country" className={field} value={code} onChange={(e) => setCode(e.target.value)}>
              {COUNTRIES.map(([c, n]) => (
                <option key={c} value={c} className="bg-[#0B0E13]">
                  {n}
                </option>
              ))}
            </select>
          </div>
          {tab === "speaker" && (
            <div>
              <label className="mb-2 block text-[13px] font-semibold text-white/70" htmlFor="gq-bio">
                Short bio
              </label>
              <textarea id="gq-bio" rows={5} className={field} value={bio} maxLength={900} onChange={(e) => setBio(e.target.value)} />
            </div>
          )}
          {!isCert && (
            <div>
              <span className="mb-2 block text-[13px] font-semibold text-white/70">Photo</span>
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-3 text-[14px] text-white/60 transition hover:border-white/30">
                <span>{photo ? "Photo added. Choose another?" : "Add your own photo (optional)"}</span>
                <span className="text-[13px] font-semibold" style={{ color: G }}>
                  Browse
                </span>
                <input type="file" accept="image/*" className="hidden" onChange={onPhoto} />
              </label>
              <p className="mt-2 text-[12px] leading-[1.5] text-white/35">
                It stays on your device. The design is drawn in your browser.
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={download}
            className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[14.5px] font-bold text-black transition-[filter] hover:brightness-110"
            style={{ background: "linear-gradient(180deg,#7BF003 0%,#3E7B00 100%)" }}
          >
            Download the design
          </button>
        </div>

        {/* preview */}
        <div className="order-1 lg:order-2">
          <div
            className={`relative mx-auto overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] ${
              isCert ? "max-w-[420px]" : "max-w-[480px]"
            }`}
          >
            <canvas
              ref={canvasRef}
              className="block h-auto w-full"
              style={{ aspectRatio: isCert ? "1785 / 2526" : "1080 / 1350" }}
              aria-label={`${label(tab)} design preview`}
            />
            {busy && <div className="absolute inset-0 animate-pulse bg-white/10" />}
          </div>
        </div>
      </div>
    </div>
  );
}
