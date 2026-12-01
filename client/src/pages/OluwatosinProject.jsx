// src/pages/OluwatosinProject.jsx
//
// Oluwatosin Adebiyi's website: case study.
//
// In Richard's voice, from his LinkedIn Post 11 and the project plan agreed
// on 30 Nov: the overview, the problem, the timeline, every feature with its
// place in the information architecture and its user flow, and a recording
// where one exists. Facts are checked against the project (two git
// histories, the handoffs): v1 8–15 May 2026, v2 31 Oct–19 Nov 2026, the
// LinkedIn Upgrade class on 7 Nov, the Cloudflare move on 14 Nov.
//
// Oluwatosin is the client and owner; Richard designed and built the site and
// is its technical lead. Her work is described from what the site says.
//
// Every feature has a screen recording (public/case-studies/oluwatosin). The
// public ones were recorded on the live site; the ones behind payment, sign-in
// or the admin were recorded on the project's local test copy, with test
// buyers only, so no real customer appears.

import React, { useEffect, useRef, useState } from "react";
import PageMeta from "../components/common/PageMeta";
import SectionToc from "../components/common/SectionToc";
import CaseHero from "../components/common/CaseHero";
import NextPair from "../components/common/NextPair";
import LiveEmbed from "../components/common/LiveEmbed";
import BuildSection from "../components/Home/BuildSection";
import ToolStack from "../components/ProjectPage/ToolStack";
import GuidelineCarousel from "../components/ProjectPage/GuidelineCarousel";
import StackCards from "../components/common/StackCards";
import QuoteCard from "../components/ProjectPage/QuoteCard";
import {
  Section,
  Prose,
  Rise,
  RiseMedia,
  Stagger,
  StaggerItem,
  SLabel,
  SHead,
  Blend,
  ACCENT as G,
} from "../components/common/CaseParts";

import heroImg from "../assets/Oluwatosin/home.webp";
import v1Home from "../assets/Oluwatosin/v1-home.webp";
import v1Story from "../assets/Oluwatosin/v1-story.webp";
import v1Writing from "../assets/Oluwatosin/v1-writing.webp";
import about from "../assets/Oluwatosin/about.webp";
import services from "../assets/Oluwatosin/services.webp";
import learn from "../assets/Oluwatosin/learn.webp";
import writing from "../assets/Oluwatosin/writing.webp";
import questionGold from "../assets/Oluwatosin/question-glass-gold.webp";
import logoPaystack from "../assets/tools/paystack.webp";
import logoCal from "../assets/tools/calcom.webp";
import logoBunny from "../assets/tools/bunny.webp";
import logoDaily from "../assets/tools/daily.webp";

const LIVE = "https://theoluwatosin.com";
const NAVY = "#2688F7"; // her brand blue, used lightly
const GOLD = "#F7B844"; // her brand gold
const VID = "/case-studies/oluwatosin";

/* ── data ────────────────────────────────────────────────────────────────── */

/* phase: v1 | gap | v2. `big` marks the milestone the build was racing toward. */
const TIMELINE = [
  { when: "May 2026", phase: "v1", title: "Version one", what: "A living archive of who she is: her story, her letters and her socials." },
  { when: "Later", phase: "gap", title: "The review", what: "Something is missing, and she can't use it the way she needs to." },
  { when: "31 Oct", phase: "v2", title: "Rebuild begins", what: "From scratch, not a refresh." },
  { when: "5 to 6 Nov", phase: "v2", title: "Selling goes live", what: "Learning, services, booking and card payments come together, on theoluwatosin.com." },
  { when: "7 Nov", phase: "v2", big: true, title: "Class day", what: "Her LinkedIn Upgrade class runs on the site." },
  { when: "14 Nov", phase: "v2", title: "The move", what: "To a platform that allows selling." },
];

/* The sitemap, as built. `f` = the feature numbers that live at that page. */
const IA = [
  {
    zone: "The public site",
    gate: "Anyone can visit",
    color: NAVY,
    pages: [
      { name: "Home", f: ["01"] },
      { name: "About" },
      { name: "My work" },
      { name: "Books and writing", kids: [{ name: "Book page" }, { name: "Book reader", f: ["08"] }] },
      { name: "Letters", f: ["09"] },
      { name: "Learn", kids: [{ name: "Class page" }] },
      { name: "Services", f: ["01"], kids: [{ name: "Checkout", f: ["02"] }] },
      { name: "Speaking" },
      { name: "Contact" },
    ],
  },
  {
    zone: "The buyer's library",
    gate: "Signed in with an email link",
    color: GOLD,
    pages: [
      { name: "My library" },
      { name: "Recorded class", f: ["06"], kids: [{ name: "Lessons" }, { name: "Workbook" }] },
      { name: "Live class", f: ["07"], kids: [{ name: "Live room" }] },
      {
        name: "Service",
        kids: [
          { name: "1. Onboarding form", f: ["03"] },
          { name: "2. Book a session", f: ["04"] },
          { name: "3. Delivered files", f: ["05"] },
        ],
      },
      { name: "Book downloads" },
      { name: "Your devices" },
    ],
  },
  {
    zone: "Her admin",
    gate: "Password, for her team only",
    color: G,
    pages: [
      { name: "Dashboard", f: ["10"] },
      { name: "Website", kids: [{ name: "Pages" }] },
      { name: "Content", kids: [{ name: "Books" }, { name: "Classes" }, { name: "Events, testimonials and more" }] },
      { name: "Shop", kids: [{ name: "Products" }, { name: "Sales and access", f: ["02"] }, { name: "Sessions", f: ["05"] }, { name: "Calendar", f: ["04"] }] },
      { name: "Community", kids: [{ name: "Responses", f: ["09"] }, { name: "Sign-ups" }, { name: "Feedback" }, { name: "Emails" }] },
    ],
  },
];

/* The browser bar text for each recording. */
const CLIP_URLS = {
  "01": "theoluwatosin.com",
  "02": "theoluwatosin.com · checkout",
  "03": "theoluwatosin.com/library",
  "04": "theoluwatosin.com/library",
  "05": "theoluwatosin.com/admin · sessions",
  "06": "theoluwatosin.com/library",
  "07": "theoluwatosin.com/library",
  "08": "theoluwatosin.com/writing",
  "09": "theoluwatosin.com/letters",
  "10": "theoluwatosin.com/admin",
};

const FEATURES = [
  {
    n: "01",
    title: "Home and services",
    body: "A visitor lands, meets her, sees what she offers and picks a service. Every section points somewhere: her work, her writing, her classes or a way to work with her.",
    lives: "Public site: Home, Services",
    flow: ["Land on the home page", "See who she is and what she offers", "Open Services", "Choose a package"],
    video: `${VID}/home-services.mp4`,
    poster: `${VID}/home-services.webp`,
  },
  {
    n: "02",
    title: "Paying, by card or transfer",
    body: "A buyer pays by card through Paystack, or by bank transfer, which she confirms from her admin. Either way, access opens the moment the payment is confirmed.",
    lives: "Public site: buy page. Admin: Sales and access",
    flow: ["Pick a class or service", "Pay by card, or choose bank transfer", "Card: confirmed at once. Transfer: she confirms it", "Access opens and a receipt arrives by email"],
    video: `${VID}/paying.mp4`,
    poster: `${VID}/paying.webp`,
  },
  {
    n: "03",
    title: "Onboarding forms",
    body: "After buying a service, the buyer fills in a short questionnaire made for that service, so she starts every session already knowing what they need.",
    lives: "Buyer's library: Onboarding forms",
    flow: ["Buy a service", "Open the library", "Fill in that service's questions", "She reads them before the first session"],
    video: `${VID}/onboarding.mp4`,
    poster: `${VID}/onboarding.webp`,
  },
  {
    n: "04",
    title: "Booking a session",
    body: "Buyers pick a time from her real availability, and the session lands in her calendar. No back-and-forth messages to find a slot.",
    lives: "Buyer's library: Booking. Admin: Calendar",
    flow: ["Send the onboarding answers", "Choose a time from her calendar", "The booking shows in the library", "The Google Meet link arrives by email"],
    video: `${VID}/booking.mp4`,
    poster: `${VID}/booking.webp`,
  },
  {
    n: "05",
    title: "Delivered files",
    body: "When she finishes a piece of work, she uploads it from the admin and it appears in that buyer's library, privately, for them alone.",
    lives: "Admin: Sessions. Buyer's library: Delivered files",
    flow: ["She uploads the finished file", "It appears in the buyer's library", "The buyer downloads it with a private link"],
    video: `${VID}/delivered.mp4`,
    poster: `${VID}/delivered.webp`,
  },
  {
    n: "06",
    title: "Library and video lessons",
    body: "Class videos play only for people who bought them, marked with the buyer's email and limited to two devices, so a paid class stays paid.",
    lives: "Buyer's library: Classes",
    flow: ["Sign in with an email link", "Open a class", "Watch the protected lessons", "Progress is saved as you go"],
    video: `${VID}/library.mp4`,
    poster: `${VID}/library.webp`,
  },
  {
    n: "07",
    title: "Live sessions",
    body: "When she teaches live, buyers join the room straight from the site, with no separate meeting link to hunt for.",
    lives: "Buyer's library: Live sessions. Admin: host a session",
    flow: ["She starts the session from her admin", "Buyers open the library", "Join the live room on the site"],
    video: `${VID}/live.mp4`,
    poster: `${VID}/live.webp`,
  },
  {
    n: "08",
    title: "The book reader",
    body: "Her books open in a page-flip reader on the site: drag a corner, use the arrows or the keyboard to turn the page, or read full screen.",
    lives: "Public site: Books and writing, Book reader",
    flow: ["Open Books and writing", "Choose a book", "Read the book", "Turn pages, or download the PDF"],
    video: `${VID}/book-reader.mp4`,
    poster: `${VID}/book-reader.webp`,
  },
  {
    n: "09",
    title: "Letters, with likes and comments",
    body: "Her letters live on the site now, not only on Substack. Readers can like them and leave a comment, and comments wait for her approval before they show.",
    lives: "Public site: Letters. Admin: Responses",
    flow: ["Open a letter", "Read it", "Like it or leave a comment", "She approves the comment from her admin"],
    video: `${VID}/letter.mp4`,
    poster: `${VID}/letter.webp`,
  },
  {
    n: "10",
    title: "Her admin",
    body: "One place to run everything: edit pages, add books and classes, manage products, see sales and who has access, keep her sessions and calendar, read feedback and email her community.",
    lives: "Admin",
    flow: ["Sign in to the admin", "Update content, products or classes", "Check sales, sessions and feedback", "Email her community"],
    video: `${VID}/admin.mp4`,
    poster: `${VID}/admin.webp`,
  },
];

/* The speaking page closes the detail stack: no flow of its own, but it is
   the page event organisers land on. */
const SPEAKING = {
  n: "",
  title: "The speaking page",
  body: "For event organisers: the topics she speaks on, the rooms she'd love to be in and where her work has already gathered people.",
  lives: "Public site: Speaking",
  flow: ["See the topics", "See past engagements", "Invite her to speak"],
  video: `${VID}/speaking.mp4`,
  poster: `${VID}/speaking.webp`,
  url: "theoluwatosin.com/speaking",
};

const BOTTLENECKS = [
  {
    k: "Hours before her class",
    t: "The platform didn't allow selling",
    b: "Her LinkedIn Upgrade class was on 7 November, and the site was taking payments. Hours before it, I found that the free plan of the platform the site ran on forbids selling, and storage was going to be a problem too. There was no time to rebuild before the class.",
    fix: "I bought time first: a fourteen-day trial carried the class. A week later I rebuilt the site for Cloudflare, a platform that allows selling, moved it over, and closed the trial before it cost anything.",
  },
  {
    k: "After the move",
    t: "Some things work differently on the new platform",
    b: "Cloudflare can't send email the old way, and its free plan limits how much work each request can do.",
    fix: "Email now goes through Resend, a mailing service built for this. Stamping each buyer's email inside downloaded PDFs is paused for now, a trade-off I chose so everything else stays fast.",
  },
  {
    k: "Signing in",
    t: "Sign-in links that said they'd expired",
    b: "Buyers sign in with a link sent to their email. Some clicked it and were told it had expired, on their first try.",
    fix: "The admin was quietly creating a second link right after sending the first, which cancelled the one in the email. I stopped that, and links work first time.",
  },
];

const SECTIONS = [
  { id: "start", label: "How it started" },
  { id: "problem", label: "The problem" },
  { id: "approach", label: "The approach" },
  { id: "timeline", label: "Timeline" },
  { id: "ia", label: "The structure" },
  { id: "journey", label: "The journey" },
  { id: "detail", label: "In detail" },
  { id: "bottlenecks", label: "What went wrong" },
  { id: "changed", label: "What I learnt" },
];

/* ── small pieces ────────────────────────────────────────────────────────── */

const P = ({ children, className = "" }) => (
  <p className={`text-[17px] leading-[1.75] text-white/70 sm:text-[18px] ${className}`}>{children}</p>
);

const Wide = ({ children, className = "" }) => (
  <div className={`min-[1720px]:-mx-20 ${className}`}>{children}</div>
);

const Card = ({ title, children }) => (
  <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
    {title && <p className="text-[18px] font-semibold leading-[1.35] text-white">{title}</p>}
    <p className="mt-3 text-[15.5px] leading-[1.65] text-white/65">{children}</p>
  </div>
);

const HEAD = "mb-6 max-w-[24ch] [text-wrap:balance]";

const Browser = ({ children, url = "theoluwatosin.com" }) => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0C0F14] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
    <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      <span className="ml-3 truncate text-[11px] text-white/40">{url}</span>
    </div>
    {children}
  </div>
);

/* A recording that plays only while its card is on screen. */
const InViewVideo = ({ src, poster, label }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={seen ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className="block aspect-[16/10] w-full bg-[#0C0F14] object-cover object-top"
    />
  );
};

/* One stacking card, on QUIV's template: the story left, the recording right. */
const DetailCard = ({ f, url }) => (
  <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-[#0B0E13] p-6 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.95)] sm:p-8 lg:grid-cols-[minmax(0,34ch)_minmax(0,1.9fr)] lg:gap-12 lg:p-10">
    <div>
      {f.n && (
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>
          Feature {f.n}
        </p>
      )}
      <h3 className="type-h1 mt-3 text-white [text-wrap:balance]">{f.title}</h3>
      <p className="mt-4 text-[16px] leading-[1.7] text-white/65">{f.body}</p>
      <p className="mt-4 text-[14px] text-white/45">
        <span className="font-semibold text-white/65">Where it lives:</span> {f.lives}
      </p>
      <ol className="mt-5 flex flex-wrap items-center gap-1.5">
        {f.flow.map((st, k) => (
          <li key={st} className="flex items-center gap-1.5">
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[12.5px] text-white/70">{st}</span>
            {k < f.flow.length - 1 && <span className="text-[12px] text-white/25" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
    </div>
    <Browser url={url}>
      <InViewVideo src={f.video} poster={f.poster} label={`${f.title}: screen recording`} />
    </Browser>
  </div>
);

/* The timeline as one track: version one in her gold, a dashed stretch for the
   months between, then version two's two weeks drawn wider so its steps read. */
const PHASE = { v1: GOLD, gap: "rgba(255,255,255,0.35)", v2: G };

const Dot = ({ t }) => {
  const c = PHASE[t.phase];
  return t.big ? (
    <span className="relative flex h-7 w-7 items-center justify-center">
      <span className="absolute inset-0 animate-ping rounded-full opacity-30" style={{ background: c }} />
      <span className="h-7 w-7 rounded-full border-[3px] border-[#07090C]" style={{ background: c, boxShadow: `0 0 24px ${c}` }} />
    </span>
  ) : (
    <span
      className="h-4 w-4 rounded-full border-[3px] border-[#07090C]"
      style={{ background: t.phase === "gap" ? "#07090C" : c, outline: `2px solid ${c}`, boxShadow: t.phase === "gap" ? "none" : `0 0 14px ${c}88` }}
    />
  );
};

const Timeline = () => (
  <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 sm:p-10">
    {/* desktop: horizontal track */}
    <div className="hidden lg:block">
      <div className="grid grid-cols-[1.15fr_1fr_4.2fr] gap-0 pb-6">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: GOLD }}>Version one · the archive</p>
        <p className="text-center text-[12px] font-semibold italic text-white/35">about five months</p>
        <p className="pl-2 text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>Version two · the office, in two weeks</p>
      </div>
      <ol className="grid grid-cols-[1.15fr_1fr_1.05fr_1.05fr_1.05fr_1.05fr]">
        {TIMELINE.map((t, i) => {
          const c = PHASE[t.phase];
          const next = TIMELINE[i + 1];
          return (
            <li key={t.when} className="relative pr-6">
              {/* the track to the next point */}
              {next && (
                <span
                  aria-hidden="true"
                  className="absolute left-3 right-0 top-[13px] h-[3px] rounded-full"
                  style={
                    t.phase === "gap" || next.phase === "gap"
                      ? { backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,0.3) 0 8px, transparent 8px 16px)` }
                      : { background: `linear-gradient(90deg, ${c}, ${PHASE[next.phase]})`, opacity: 0.75 }
                  }
                />
              )}
              <div className="relative flex h-7 items-center">
                <Dot t={t} />
              </div>
              <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.14em]" style={{ color: c }}>{t.when}</p>
              <p className={`mt-1.5 font-semibold leading-[1.25] text-white ${t.big ? "text-[20px]" : "text-[17px]"}`}>{t.title}</p>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-white/60">{t.what}</p>
            </li>
          );
        })}
      </ol>
    </div>

    {/* phones and tablets: vertical track */}
    <ol className="relative space-y-7 lg:hidden">
      {TIMELINE.map((t, i) => {
        const c = PHASE[t.phase];
        const next = TIMELINE[i + 1];
        return (
          <li key={t.when} className="relative grid grid-cols-[28px_1fr] gap-4">
            {next && (
              <span
                aria-hidden="true"
                className="absolute bottom-[-28px] left-[13px] top-7 w-[3px] rounded-full"
                style={
                  t.phase === "gap" || next.phase === "gap"
                    ? { backgroundImage: `repeating-linear-gradient(180deg, rgba(255,255,255,0.3) 0 8px, transparent 8px 16px)` }
                    : { background: `linear-gradient(180deg, ${c}, ${PHASE[next.phase]})`, opacity: 0.75 }
                }
              />
            )}
            <div className="flex h-7 items-center justify-center"><Dot t={t} /></div>
            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-[0.14em]" style={{ color: c }}>{t.when}</p>
              <p className="mt-1 text-[17px] font-semibold text-white">{t.title}</p>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-white/60">{t.what}</p>
            </div>
          </li>
        );
      })}
    </ol>
  </div>
);

/* Feature-number chips on a sitemap node. */
const Chips = ({ f }) =>
  f ? (
    <span className="ml-auto flex shrink-0 gap-1">
      {f.map((n) => (
        <span key={n} className="rounded-md bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11px] text-white/55">
          F{n}
        </span>
      ))}
    </span>
  ) : null;

/* One branch of the sitemap: a page, then its child pages on a tree line. */
const Node = ({ page, color }) => (
  <li className="relative pl-6">
    <span className="absolute left-0 top-[19px] h-px w-5" style={{ background: `${color}55` }} aria-hidden="true" />
    <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0D1117] px-3 py-2">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} aria-hidden="true" />
      <span className="text-[14.5px] text-white/85">{page.name}</span>
      <Chips f={page.f} />
    </div>
    {page.kids && (
      <ul className="relative mt-2 ml-3 space-y-2 border-l pb-1" style={{ borderColor: `${color}40` }}>
        {page.kids.map((k) => (
          <li key={k.name} className="relative pl-5">
            <span className="absolute left-0 top-[16px] h-px w-4" style={{ background: `${color}40` }} aria-hidden="true" />
            <div className="flex items-center gap-2 rounded-md border border-dashed border-white/10 px-3 py-1.5">
              <span className="text-[13.5px] text-white/65">{k.name}</span>
              <Chips f={k.f} />
            </div>
          </li>
        ))}
      </ul>
    )}
  </li>
);

/* The information architecture as a sitemap: the domain at the top, three
   zones under it, each behind its own way in, and every page beneath. */
const SiteMap = () => (
  <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-5 sm:p-8 lg:p-10">
    <div className="flex justify-center">
      <div className="rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-center">
        <p className="text-[16px] font-semibold text-white">theoluwatosin.com</p>
        <p className="text-[12.5px] text-white/45">One site, one sign-in for buyers, one admin</p>
      </div>
    </div>
    {/* connector: trunk and the bar across the three zones (desktop only) */}
    <div className="relative mx-auto hidden h-10 lg:block" aria-hidden="true">
      <span className="absolute left-1/2 top-0 h-5 w-px bg-white/20" />
      <span className="absolute left-[16.66%] right-[16.66%] top-5 h-px bg-white/20" />
      {[16.66, 50, 83.33].map((l) => (
        <span key={l} className="absolute top-5 h-5 w-px bg-white/20" style={{ left: `${l}%` }} />
      ))}
    </div>
    <div className="mt-6 grid gap-8 lg:mt-0 lg:grid-cols-3 lg:gap-6">
      {IA.map((z) => (
        <div key={z.zone}>
          <div className="rounded-xl border px-4 py-3" style={{ borderColor: `${z.color}55`, background: `${z.color}12` }}>
            <p className="text-[16px] font-semibold text-white">{z.zone}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-white/55">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {z.zone === "The public site" ? <circle cx="12" cy="12" r="9" /> : <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>}
              </svg>
              {z.gate}
            </p>
          </div>
          <ul className="relative ml-4 mt-3 space-y-2 border-l pt-1" style={{ borderColor: `${z.color}55` }}>
            {z.pages.map((pg) => (
              <Node key={pg.name} page={pg} color={z.color} />
            ))}
          </ul>
        </div>
      ))}
    </div>
    <p className="mt-8 text-[13px] text-white/40">F01 to F10: where each feature below lives.</p>
  </div>
);

/* ── page ────────────────────────────────────────────────────────────────── */

export default function OluwatosinProject() {
  return (
    <div className="relative min-h-screen bg-[#07090C] font-['Outfit'] text-white">
      <PageMeta
        title="Oluwatosin Adebiyi: Website"
        description="The same personal website, built twice. First as an archive of who she is, then as the office her work runs from: a shop, bookings, a video library, live classes, a book reader and an admin."
        image={`https://richardenoch.com${heroImg}`}
        url="/projects/oluwatosin"
      />

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-60 -top-20 h-[500px] w-[500px] rounded-full blur-[160px]" style={{ background: `${NAVY}22` }} />
        <div className="absolute -right-60 top-1/2 h-[420px] w-[420px] rounded-full blur-[140px]" style={{ background: `${GOLD}12` }} />
      </div>

      <SectionToc sections={SECTIONS} />

      <div className="relative z-10">
        <CaseHero
          image={about}
          imageAlt="Oluwatosin Adebiyi on the About page of her website"
          badge="Oluwatosin Adebiyi · Website"
          title="Design success is luck refined by relentless iteration."
          lead="I built Oluwatosin's website twice: first as an archive of who she is, then, months later, as the office her work now runs from."
          focus="70% 30%"
          minHeight="78vh"
          size="compact"
          width="max-w-[1400px]"
          meta={[
            { label: "Client", value: "Oluwatosin Adebiyi" },
            { label: "My role", value: "Design, build and technical lead" },
            { label: "Versions", value: "May 2026, then November 2026" },
            { label: "Live", value: "theoluwatosin.com" },
          ]}
        />

        {/* ── 01 how it started ── */}
        <Section id="start" first>
          <Wide className="mb-16">
            <RiseMedia>
              <LiveEmbed src={LIVE} poster={heroImg} title="Oluwatosin Adebiyi" openLabel="Open theoluwatosin.com" autoLoad />
            </RiseMedia>
          </Wide>

          <Prose>
            <Rise>
              <SLabel n="01" t="How it started" />
              <SHead white="Version one was an archive" accent="of who she is" className={HEAD} />
              <P className="mb-5">
                About four months ago, I had an approach to website design, and I used it to build
                Oluwatosin's personal website. It was a really good one at the time, and the goal
                was simple: capture and communicate who she is, along with her expressions, on a
                website.
              </P>
              <P>
                Oluwatosin is a force to be reckoned with, a star shining bright, and yet a gentle
                soul. So we did exactly that. It was a becoming season. The site had a few of her
                letters from Substack, and her socials were all there, better and more professional
                than a Linktree at the time.
              </P>
            </Rise>
          </Prose>

          <Wide className="mt-14">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [v1Home, "Home"],
                [v1Story, "Her story"],
                [v1Writing, "Writing"],
              ].map(([src, label], k) => (
                <RiseMedia key={label} delay={k * 0.05}>
                  <figure>
                    <Browser url="version one">
                      <img src={src} alt={`Version one: ${label}`} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
                    </Browser>
                    <figcaption className="mt-3 text-[14px] text-white/50">Version one, May 2026: {label.toLowerCase()}</figcaption>
                  </figure>
                </RiseMedia>
              ))}
            </div>
          </Wide>
        </Section>

        {/* ── 02 the problem ── */}
        <Section id="problem">
          <Prose>
            <Rise>
              <SLabel n="02" t="The problem" />
              <SHead white="It was beautiful," accent="but she couldn't use it the way she needed" className={HEAD} />
              <P>
                Despite how nice it was, something was missing, and she couldn't use it as much as
                she wanted. Her work had grown. She was teaching classes, offering services and
                writing books, and none of that could happen on the site. People could read about
                her, but they couldn't work with her there.
              </P>
            </Rise>
          </Prose>
          <Rise className="mt-12">
            <figure
              className="relative overflow-hidden rounded-3xl border p-8 sm:p-12"
              style={{ borderColor: `${GOLD}35`, background: `radial-gradient(ellipse at 0% 0%, ${GOLD}14 0%, transparent 55%), rgba(255,255,255,0.02)` }}
            >
              {/* The Summit page's glass question mark, in her gold. */}
              <img
                src={questionGold}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute right-[6%] top-1/2 hidden h-[130%] w-auto max-w-none -translate-y-1/2 rotate-[16deg] drop-shadow-[0_0_40px_rgba(247,184,68,0.35)] lg:block"
              />
              <p className="relative text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: GOLD }}>The question</p>
              <blockquote className="relative mt-5 max-w-[34ch] font-['Outfit'] text-[26px] font-semibold leading-[1.3] tracking-[-0.015em] text-white [text-wrap:balance] sm:text-[34px]">
                How does a website that tells her story become the place her work actually happens?
              </blockquote>
            </figure>
          </Rise>
        </Section>

        {/* ── 03 the approach ── */}
        <Section id="approach">
          <Prose>
            <Rise>
              <SLabel n="03" t="The approach" />
              <SHead white="From a digital archive" accent="to an office and a service website" className={HEAD} />
              <P className="mb-5">
                A few months later, we reviewed the project. Between finishing it and revisiting it,
                I had developed a new workflow for building projects like this. And one of my
                philosophies is that design exists to solve a problem. Whatever form it takes, if the
                problem isn't solved, the job isn't done yet.
              </P>
              <P className="mb-5">
                This time there was more clarity about what the website had to do. It had to evolve
                from a digital archive of a journey into an office and service-based website. So we
                revisited the information architecture, the user flow, the processes, and the
                integrations with the many third-party platforms that support it.
              </P>
              <P>
                The new site needed far more than the old one could carry, so I rebuilt it from
                scratch rather than patching it, keeping who she is at the centre of every page.
              </P>
            </Rise>
          </Prose>
          <Wide className="mt-14">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [services, "Services"],
                [learn, "Learn"],
                [writing, "Books and writing"],
              ].map(([src, label], k) => (
                <RiseMedia key={label} delay={k * 0.05}>
                  <figure>
                    <Browser url={`theoluwatosin.com/${label === "Books and writing" ? "writing" : label.toLowerCase()}`}>
                      <img src={src} alt={`Version two: ${label}`} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
                    </Browser>
                    <figcaption className="mt-3 text-[14px] text-white/50">Version two, November 2026: {label.toLowerCase()}</figcaption>
                  </figure>
                </RiseMedia>
              ))}
            </div>
          </Wide>
        </Section>

        {/* ── 04 timeline ── */}
        <Section id="timeline">
          <Rise>
            <SLabel n="04" t="Timeline" />
            <SHead white="Two versions," accent="six months apart" className={HEAD} />
          </Rise>
          <Rise className="mt-12">
            <Timeline />
          </Rise>
        </Section>

        {/* ── 05 information architecture ── */}
        <Section id="ia">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-14">
            <Prose>
              <Rise>
                <SLabel n="05" t="The structure" />
                <SHead white="One site," accent="three places to be" className={HEAD} />
                <P>
                  Before any screen, I mapped where everything lives. The public site is for anyone
                  meeting her. The library is for people who have bought something, and they get in
                  with a link sent to their email. The admin is hers, so she runs the whole thing
                  herself. Every feature below sits somewhere on this map.
                </P>
              </Rise>
            </Prose>
            <Rise delay={0.08}>
              <ToolStack
                columns={2}
                tools={[
                  { id: "astro", role: "The website itself" },
                  { id: "supabase", role: "Content, buyers, access and files" },
                  { id: "paystack", label: "Paystack", img: logoPaystack, fill: true, role: "Card payments" },
                  { id: "calcom", label: "Cal.com", img: logoCal, fill: true, role: "Booking sessions" },
                  { id: "bunny", label: "Bunny Stream", img: logoBunny, role: "Protected class videos" },
                  { id: "daily", label: "Daily", img: logoDaily, fill: true, role: "Live session rooms" },
                  { id: "resend", role: "Emails to buyers and her community" },
                  { id: "cloudflare", role: "Hosting" },
                ]}
              />
            </Rise>
          </div>

          <Wide className="mt-14">
            <Rise>
              <SiteMap />
            </Rise>
          </Wide>
        </Section>

        {/* ── 06 the journey: the buying flow, one frame per step ── */}
        <div id="journey" className="scroll-mt-0">
          <GuidelineCarousel
            n="06"
            label="The journey"
            white="From a visitor"
            accent="to a client."
            description="Five flows take someone from landing on her site to holding the finished work. Each was recorded as someone would use it, the paid steps on a test copy of the site with test buyers. Scroll to move through them."
            orientation="landscape"
            color={G}
            skipLabel="Skip the flows"
            slides={FEATURES.slice(0, 5).map((f) => ({
              video: f.video,
              poster: f.poster,
              src: f.poster,
              alt: `${f.title}: screen recording`,
              title: f.title,
              caption: f.body,
            }))}
          />
        </div>

        {/* ── 07 in detail: the rest, on QUIV's stacking cards ── */}
        <Section id="detail" width="bleed">
          <Prose className="mb-14">
            <Rise>
              <SLabel n="07" t="In detail" />
              <SHead white="Once they're in," accent="and behind the scenes" className={HEAD} />
              <P>
                What buyers and readers do once they arrive, and the admin she runs it all from.
              </P>
            </Rise>
          </Prose>
          <StackCards>
            {[...FEATURES.slice(5), SPEAKING].map((f) => (
              <DetailCard key={f.title} f={f} url={f.url || CLIP_URLS[f.n]} />
            ))}
          </StackCards>
        </Section>

        {/* ── 08 bottlenecks ── */}
        <Section id="bottlenecks">
          <Rise>
            <SLabel n="08" t="What went wrong" />
            <SHead white="Not everything went to plan," accent="and here's how I handled it" className={`${HEAD} !mb-12`} />
          </Rise>
          <div className="space-y-5">
            {BOTTLENECKS.map((b, i) => (
              <Rise key={b.t} delay={i * 0.04}>
                <div className="grid gap-6 rounded-2xl border border-white/8 bg-white/[0.025] p-7 md:grid-cols-2 md:gap-10">
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/40">{b.k}</p>
                    <p className="mt-2 text-[20px] font-semibold leading-[1.3] text-white">{b.t}</p>
                    <p className="mt-3 text-[16px] leading-[1.65] text-white/65">{b.b}</p>
                  </div>
                  <div className="border-t border-white/8 pt-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                    <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>How I got round it</p>
                    <p className="mt-2 text-[16px] leading-[1.65] text-white/80">{b.fix}</p>
                  </div>
                </div>
              </Rise>
            ))}
          </div>
        </Section>

        {/* ── 08 what I learnt ── */}
        <Section id="changed" className="!pb-10">
          <Prose>
            <Rise>
              <SLabel n="09" t="What I learnt" />
              <SHead white="Nothing is too good for revision" accent="or too broken to fix" className={HEAD} />
              <P className="mb-5">
                It was an interesting project, and as I speak, a couple of updates are still in
                view. Version one wasn't wrong. It did what it was built for. It just wasn't built for
                what she needed next, and the best thing I could do was say so and build again.
              </P>
              <P>
                It changed how I start projects too. I now choose the platform for what a site will
                need, not just what it starts with, and the payment setup from this build is the
                route I reach for whenever a project needs to take money.
              </P>
            </Rise>
          </Prose>
          <Rise className="mt-12">
            <QuoteCard pending name="Oluwatosin Adebiyi" initials="OA" role="Client" org="theoluwatosin.com" accent={GOLD} />
          </Rise>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            <StaggerItem>
              <Card title="Design exists to solve a problem">If the problem isn't solved, the job isn't done yet, however good it looks.</Card>
            </StaggerItem>
            <StaggerItem>
              <Card title="Plan for where it's going">Pick the platform, the structure and the tools for what the site will become, not only what it is today.</Card>
            </StaggerItem>
          </Stagger>
          <Rise className="mt-12">
            <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-white/8 bg-white/[0.025] p-7">
              <p className="flex-1 text-[17px] leading-[1.5] text-white/80">
                Was your website built for a season you've now outgrown? Let's talk about what it could become.
              </p>
              <a
                href="/contact?service=websites"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[14.5px] font-bold text-black transition-[filter] hover:brightness-110"
                style={{ background: "linear-gradient(180deg,#7BF003 0%,#3E7B00 100%)" }}
              >
                Tell me about your website
              </a>
            </div>
          </Rise>
        </Section>

        <NextPair
          inCategory={{
            to: "/website-design",
            title: "More website work",
            blurb: "Other sites, other briefs: the websites index.",
          }}
        />

        <Blend h={32} />
        <BuildSection compact />
        <div className="h-16 lg:hidden" />
      </div>
    </div>
  );
}
