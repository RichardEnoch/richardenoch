// src/pages/MaryKidsHubProject.jsx
//
// Mary Kids Hub — website case study.
//
// Every claim here is checked against the project itself: the git history of
// `mary's kids hub` (28 commits, 2–23 Oct 2026), its WEBSITE-PROCESS.md and
// RECOVERY.md, and the client's 11 Oct review log. Times are taken from the
// commits, not from memory. Where Richard's account and the logs differed, the
// logs won and the difference was raised with him rather than smoothed over.
//
// Structure follows the case-study outline agreed for every project page:
// how it started, the problem, the approach, what I did, the bottlenecks,
// what I'd do differently, and what it changed in my process.

import React from "react";
import PageMeta from "../components/common/PageMeta";
import SectionToc from "../components/common/SectionToc";
import CaseHero from "../components/common/CaseHero";
import NextPair from "../components/common/NextPair";
import ScreenWheel from "../components/common/ScreenWheel";
import LiveEmbed from "../components/common/LiveEmbed";
import FrameGuard from "../components/common/FrameGuard";
import MkhLettering from "../components/ProjectPage/MkhLettering";
import ToolStack from "../components/ProjectPage/ToolStack";
import StoryTestimonial from "../components/ProjectPage/StoryTestimonial";
import BuildSection from "../components/Home/BuildSection";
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

import siteHome from "../assets/MaryKidsHub/site-home.webp";
import heroScene from "../assets/MaryKidsHub/hero-scene.webp";
import siteShelf from "../assets/MaryKidsHub/site-shelf.webp";
import siteWorlds from "../assets/MaryKidsHub/site-worlds.webp";
import siteBooks from "../assets/MaryKidsHub/site-books.webp";
import siteJoeyLive from "../assets/MaryKidsHub/site-joey-live.webp";
import siteLegends from "../assets/MaryKidsHub/site-legends.webp";
import siteGuwg from "../assets/MaryKidsHub/site-guwg.webp";
import siteBookClub from "../assets/MaryKidsHub/site-bookclub.webp";
import siteContact from "../assets/MaryKidsHub/site-contact.webp";
import coverJoey from "../assets/MaryKidsHub/cover-joey.webp";
import coverEssie from "../assets/MaryKidsHub/cover-essie.webp";
import coverDave from "../assets/MaryKidsHub/cover-dave.webp";
import coverLegends from "../assets/MaryKidsHub/cover-legends.webp";
import coverGuwg from "../assets/MaryKidsHub/cover-guwg.webp";
import coverGuwg2 from "../assets/MaryKidsHub/cover-guwg2.webp";
import pageLegends from "../assets/MaryKidsHub/page-legends.webp";
import guwgComic1 from "../assets/MaryKidsHub/guwg-comic-1.webp";
import guwgComic2 from "../assets/MaryKidsHub/guwg-comic-2.webp";
import sheetJoey from "../assets/MaryKidsHub/sheet-joey.webp";
import sheetDave from "../assets/MaryKidsHub/sheet-dave.webp";
import sheetKnight from "../assets/MaryKidsHub/sheet-knight.webp";
import sheetHarriet from "../assets/MaryKidsHub/sheet-harriet.webp";
import clipJoey from "../assets/MaryKidsHub/clip-joey-build.webp";
import clipDave from "../assets/MaryKidsHub/clip-davekit-juggle.webp";
import clipEssie from "../assets/MaryKidsHub/clip-essie-greet.webp";
import clipHarriet from "../assets/MaryKidsHub/clip-harriet-celebrate.webp";

const LIVE = "https://www.marykidshub.com";
// The client's own yellow, used sparingly so the page still reads as this
// portfolio rather than as a copy of their site.
const Y = "#FFD12E";

/* ── data ────────────────────────────────────────────────────────────────── */

const SHELF = [
  { src: coverJoey, t: "Joey", s: "Crafted" },
  { src: coverEssie, t: "Essie Lane", s: "Crafted · coming soon" },
  { src: coverDave, t: "Dave", s: "Crafted" },
  { src: coverLegends, t: "The Midnight Road to Freedom", s: "Chronicles of Legends" },
  { src: coverGuwg, t: "Growing Up with God", s: "Devotional · Vol. 1" },
  { src: coverGuwg2, t: "Growing Up with God", s: "Devotional · Vol. 2" },
];

const REFERENCES = [
  {
    from: "Wimpy Kid",
    took: "Micro-interactions, scroll effects, and characters that are alive on the page.",
  },
  {
    from: "Bluey",
    took: "One vibe and lots of colour, instead of one brand colour doing everything.",
  },
  {
    from: "LEGO Kids",
    took: "Each world gets its own look, so moving between series feels like travelling.",
  },
];

// From the decisions table in WEBSITE-PROCESS.md, word for word in substance.
const DECISIONS = [
  {
    asked: "A purple main colour",
    decided: "No single brand colour. Vibrant multi-colour with ink outlines.",
  },
  {
    asked: "A draft display font",
    decided: "Rejected. Headlines use the client's own hand-drawn SVG alphabet.",
  },
  {
    asked: "Pill buttons",
    decided: "Outlined, softly squared buttons with a clear press effect.",
  },
  {
    asked: "Outlined panel sections",
    decided: "Full-width colour bands joined by organic cloud edges.",
  },
];

const WHEEL = [
  {
    src: siteHome,
    alt: "The Mary Kids Hub home page",
    kicker: "Home",
    title: "Read. Grow. Rise.",
    body: "The hero changes scene on each visit, the books fan out on a 3D shelf, and the stickers around the edge belong to the books they came from.",
    href: LIVE,
    hrefLabel: "Open the site",
  },
  {
    src: siteShelf,
    alt: "The series shelf on the home page",
    kicker: "The shelf",
    title: "Pick a series, the shelf changes",
    body: "Crafted, Chronicles of Legends and Growing Up with God sit side by side. Choosing one swaps the whole shelf, and every book has a buy and an about.",
    href: `${LIVE}/books`,
    hrefLabel: "See the books",
  },
  {
    src: siteBooks,
    alt: "The Mary Kids Hub books page",
    kicker: "All the books",
    title: "Every book, one shelf",
    body: "The full catalogue in one place, grouped by series, with a character standing guard at the edge of each one.",
    href: `${LIVE}/books`,
    hrefLabel: "See all the books",
  },
  {
    src: siteWorlds,
    alt: "The world doors on the home page",
    kicker: "Worlds",
    title: "Each door opens somewhere different",
    body: "The idea from LEGO Kids: every series is its own world, with its own colour, sound and motion, so a reader travels rather than scrolls.",
    href: `${LIVE}/worlds`,
    hrefLabel: "Pick a world",
  },
  {
    src: siteLegends,
    alt: "The Chronicles of Legends world",
    kicker: "Chronicles of Legends",
    title: "Night, a lantern and a river",
    body: "Real people who changed the world, retold as graphic novels. The world goes dark to match the first book, Harriet Tubman's midnight road.",
    href: `${LIVE}/chronicles-of-legends`,
    hrefLabel: "Walk the midnight road",
  },
  {
    src: siteGuwg,
    alt: "The Growing Up with God world",
    kicker: "Growing Up with God",
    title: "A devotional, not a lecture",
    body: "Thirty days, one short story a day, comics inside. The world borrows the book's armour-and-mountains lettering instead of a generic church look.",
    href: `${LIVE}/growing-up-with-god`,
    hrefLabel: "Open the devotional",
  },
  {
    src: siteBookClub,
    alt: "The Mary Kids Hub book club page",
    kicker: "Book club",
    title: "One book a month, and a challenge",
    body: "Readers get the club; grown-ups do the signing up. Nothing on the site asks a child for their details.",
    href: `${LIVE}/book-club`,
    hrefLabel: "Join the club",
  },
];

const CLIPS = [
  { src: clipJoey, name: "Joey", act: "Building" },
  { src: clipEssie, name: "Essie Lane", act: "Greeting" },
  { src: clipDave, name: "Dave", act: "Keepy-uppy" },
  { src: clipHarriet, name: "Harriet", act: "Celebrating" },
];

const SHEETS = [
  { src: sheetJoey, name: "Joey", cap: "Joey: four views and five expressions, drawn from the book cover." },
  { src: sheetDave, name: "Dave", cap: "Dave, in the same layout, so every character is built the same way." },
  { src: sheetKnight, name: "The knight", cap: "The knight, for Growing Up with God." },
  { src: sheetHarriet, name: "Harriet", cap: "Harriet, for Chronicles of Legends." },
];

const PIPELINE = [
  {
    n: "1",
    t: "A character sheet",
    b: "Each character is drawn as a turnaround: front, three-quarter, side and back, plus a row of expressions. Every clip starts from the same person.",
  },
  {
    n: "2",
    t: "Green-screen clips",
    b: "Generated in Gemini from the sheet: plain green background, full body, the same framing every time. Portrait for actions, landscape for walk-ons.",
  },
  {
    n: "3",
    t: "Keyed and cleaned",
    b: "Frames pulled out, the green keyed away with soft edges, each action trimmed to the part that moves, every clip scaled and aligned on the feet.",
  },
  {
    n: "4",
    t: "Alive on the page",
    b: "An idle loop always plays. Point at a character and it acts; each tap plays the next action. They also act on their own while on screen.",
  },
];

const BOTTLENECKS = [
  {
    k: "The clips",
    t: "Gemini kept extending the last video",
    b: "Asking for a new action in the same chat didn't make a new clip. It continued the previous one, with the new action buried in the second half.",
    fix: "One new chat per clip, and a sheet of ready prompts so each one started clean.",
  },
  {
    k: "The motion",
    t: "Generated people move slowly",
    b: "Straight out of the generator, every action looked like it was underwater. The client asked for “natural speed”.",
    fix: "Every action sped up about 1.3×, trimmed tighter, and loops ended on the frame closest to the first so they never jump.",
  },
  {
    k: "The launch",
    t: "It went live with dead ends",
    b: "The client's review on 11 October logged fourteen issues. Three were serious: the book-club link went nowhere, the contact form sent nothing, and a buy button sold a devotional volume that wasn't out yet.",
    fix: "All fourteen closed by 16 October. The review suggested a Google Form; I wired the forms to a small serverless function and a Supabase table instead, so submissions land somewhere I can see.",
  },
  {
    k: "The clouds",
    t: "A reference means more than it says",
    b: "The client shared a cloud-transition video. I built floating clouds; they came out a few days later at her request. What she actually wanted was the feeling between sections, not clouds drifting over the page.",
    fix: "Cloud edges that join one coloured band to the next, outlined and cel-shaded so they read as drawn, not as bubble wrap.",
  },
];

const DIFFERENTLY = [
  {
    t: "Turn analytics on from day one",
    b: "Analytics was never switched on, so I can't show how many people visit or which books they look at. Analytics can't record the past, so it now goes on the first day of every site.",
  },
  {
    t: "Click every form before launch",
    b: "The site went live with a book club link that went nowhere and a contact form that sent nothing. Every form now gets one real submission before anything goes live.",
  },
];

const RESULTS = [
  { v: "4 days", l: "from the first build to launch on marykidshub.com" },
  { v: "6 books", l: "across three series, together in one place for the first time" },
  { v: "1 home", l: "for the books, the author, the book club, trainings and episodes" },
];

const SECTIONS = [
  { id: "start", label: "How it started" },
  { id: "problem", label: "The problem" },
  { id: "approach", label: "The approach" },
  { id: "lettering", label: "The lettering" },
  { id: "did", label: "What I built" },
  { id: "characters", label: "Live characters" },
  { id: "bottlenecks", label: "Bottlenecks" },
  { id: "differently", label: "What I'd change" },
  { id: "result", label: "The result" },
  { id: "changed", label: "What it changed" },
];

/* ── small pieces ────────────────────────────────────────────────────────── */

const P = ({ children, className = "" }) => (
  <p className={`text-[17px] leading-[1.75] text-white/70 sm:text-[18px] ${className}`}>
    {children}
  </p>
);

/* A screenshot in a browser frame, so a capture of the site reads as the site. */
const Browser = ({ src, alt, url = "marykidshub.com", caption, className = "" }) => (
  <figure className={className}>
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0C0F14] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate text-[11px] text-white/40">{url}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" className="block w-full" />
    </div>
    {caption && (
      <figcaption className="mt-3 text-[14px] leading-[1.6] text-white/50">
        {caption}
      </figcaption>
    )}
  </figure>
);

const Plate = ({ src, alt, caption, ratio, className = "", imgClass = "" }) => (
  <figure className={className}>
    <div
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`block w-full ${ratio ? "h-full object-contain" : ""} ${imgClass}`}
      />
    </div>
    {caption && (
      <figcaption className="mt-3 text-[14px] leading-[1.6] text-white/50">
        {caption}
      </figcaption>
    )}
  </figure>
);

/* The style sheet itself, running and scrollable. It lives in /public as
   the client saw it, fonts, motion and all, so nothing is lost to a
   screenshot. */
const SHEET_URL = "/case-studies/mary-kids-hub/style-sheet/";
const StyleSheetFrame = () => (
  <figure>
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0C0F14] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate text-[11px] text-white/40">
          Style sheet, draft four
        </span>
      </div>
      <div className="h-[78vh] max-h-[860px] min-h-[520px]">
        <FrameGuard>
          <iframe
            src={SHEET_URL}
            title="Mary Kids Hub style sheet, draft four"
            loading="lazy"
            className="block h-full w-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin"
          />
        </FrameGuard>
      </div>
    </div>
    <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[14px] leading-[1.6] text-white/50">
      <span>
        Click the frame to scroll through it. This is the working style sheet Mary
        approved, with the yellow tags naming where each idea came from.
      </span>
      <a
        href={SHEET_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold"
        style={{ color: G }}
      >
        Open it full screen ↗
      </a>
    </figcaption>
  </figure>
);

/* Text keeps to the page's column. Images alone may run a little wider, and
   only on screens with room for it, so nothing ever pushes the page sideways. */
const Wide = ({ children, className = "" }) => (
  <div className={`min-[1720px]:-mx-20 ${className}`}>{children}</div>
);

const Card = ({ title, children }) => (
  <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
    {title && <p className="text-[18px] font-semibold leading-[1.35] text-white">{title}</p>}
    <p className="mt-3 text-[15.5px] leading-[1.65] text-white/65">{children}</p>
  </div>
);

const Label = ({ children, color = G }) => (
  <p className="mb-5 text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color }}>
    {children}
  </p>
);

/* ── page ────────────────────────────────────────────────────────────────── */

export default function MaryKidsHubProject() {
  return (
    <div className="relative min-h-screen bg-[#07090C] font-['Outfit'] text-white">
      <PageMeta
        title="Mary Kids Hub: Website"
        description="Never say it's impossible. A children's publisher's books needed a shelf as alive as Diary of a Wimpy Kid. Here is how I designed and built it, from a style sheet and my own lettering to characters that walk out of the books."
        image={`https://richardenoch.com${siteHome}`}
        url="/projects/mary-kids-hub"
      />

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-60 -top-20 h-[500px] w-[500px] rounded-full blur-[160px]" style={{ background: `${Y}14` }} />
        <div className="absolute -right-60 top-1/2 h-[420px] w-[420px] rounded-full blur-[140px]" style={{ background: `${G}10` }} />
      </div>

      <SectionToc sections={SECTIONS} />

      <div className="relative z-10">
        <CaseHero
          image={heroScene}
          imageAlt="A mountain landscape from one of the Mary Kids Hub book worlds"
          badge="Mary Kids Hub · Website"
          title="Never say it's impossible."
          lead="I'd designed a few books for Mary Kids Hub. This time they needed a shelf: a website as alive as the books themselves. I designed and built it, and it changed how I build every website since."
          focus="50% 60%"
          minHeight="100svh"
          width="max-w-[1400px]"
          meta={[
            { label: "Client", value: "Mary Kids Hub" },
            { label: "My role", value: "Design and build" },
            { label: "Launched", value: "October 2026" },
            { label: "Built with", value: "Astro, GSAP, Claude Code" },
          ]}
        />

        {/* ── 01 how it started ── */}
        <Section id="start" first>
          {/* The site itself, running. Mary Kids Hub allows framing from this
              domain only (frame-ancestors in its vercel.json). */}
          <Wide className="mb-16">
            <RiseMedia>
              <LiveEmbed src={LIVE} poster={siteHome} title="Mary Kids Hub" openLabel="Open marykidshub.com" autoLoad />
            </RiseMedia>
          </Wide>

          <Prose>
            <Rise>
              <SLabel n="01" t="How it started" />
              <SHead white="The books needed" accent="a shelf." className="mb-6 max-w-[22ch]" />
              <P className="mb-5">
                In the past six months I had the privilege of working on a couple of book designs
                for Mary Akanbi, who writes illustrated books for readers aged 8 to 16. The cover
                and a new layout for <em>Joey</em>, the <em>Growing Up with God</em> devotional, and{" "}
                <em>Chronicles of Legends</em>, her retelling of Harriet Tubman's escape. This time,
                we needed to build a shelf for them.
              </P>
              <P className="mb-5">
                I'd had the idea for a while, but one thing held me back. Mary wanted it to feel as
                alive as the Diary of a Wimpy Kid website, and I thought, “That's a whole lot of
                custom-made assets, all moving like they have a mind of their own.”
              </P>
              <P>
                When the task finally landed on my table, I had no choice but to get to work. So I
                started with one thought: let me actually see what's possible.
              </P>
            </Rise>
          </Prose>

          <Stagger className="mt-14 grid grid-cols-3 gap-3 sm:gap-5 md:grid-cols-6">
            {SHELF.map((b) => (
              <StaggerItem key={b.src}>
                <figure>
                  <div className="overflow-hidden rounded-lg border border-white/10 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] transition-transform duration-500 hover:-translate-y-1.5">
                    <img src={b.src} alt={`${b.t} cover`} loading="lazy" className="block aspect-[600/853] w-full object-cover" />
                  </div>
                  <figcaption className="mt-2.5">
                    <span className="block text-[13px] font-semibold leading-tight text-white/85">{b.t}</span>
                    <span className="block text-[12px] text-white/45">{b.s}</span>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
            <Plate src={guwgComic1} alt="A comic page from Growing Up with God" ratio="2 / 3" />
            <Plate src={guwgComic2} alt="A second comic page from Growing Up with God" ratio="2 / 3" />
            <Plate src={pageLegends} alt="A page from Chronicles of Legends" ratio="2 / 3" />
          </div>
          <p className="mt-3 text-[14px] leading-[1.6] text-white/50">
            Inside the books: comic pages from the Growing Up with God devotional, and a page from
            Chronicles of Legends.
          </p>
        </Section>

        {/* ── 02 the problem ── */}
        <Section id="problem">
          <Prose>
            <Rise>
              <SLabel n="02" t="The problem" />
              <SHead white="A brand with books," accent="and nowhere to find them all." className="mb-6 max-w-[24ch]" />
              <P className="mb-5">
                We had written and designed the books. Mary Kids Hub was now a real brand with real
                products, but there was nowhere they all lived together. A parent who heard about
                one book had no way to find the rest, learn who was behind them, or see everything
                else the Hub does.
              </P>
              <P>
                The site had to be that home: one place where our audience could get the full
                picture of every book, the people behind them, and much more. And it had to feel as
                alive as the stories inside the books.
              </P>
            </Rise>
          </Prose>
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StaggerItem><Card title="Every book">Six books across three series, each with its own page, cover and where to buy it.</Card></StaggerItem>
            <StaggerItem><Card title="The people behind them">Who writes the books, and what Mary Kids Hub stands for.</Card></StaggerItem>
            <StaggerItem><Card title="A club for readers">One book a month and a challenge to go with it, with grown-ups doing the signing up.</Card></StaggerItem>
            <StaggerItem><Card title="Something for parents">Trainings for the grown-ups raising readers, and the animated series on the way.</Card></StaggerItem>
          </Stagger>
        </Section>

        {/* ── 03 the approach ── */}
        <Section id="approach">
          <Prose className="mb-12">
            <Rise>
              <SLabel n="03" t="The approach" />
              <SHead white="References first," accent="then a style sheet." className="mb-6 max-w-[22ch]" />
              <P className="mb-5">
                I checked out Diary of a Wimpy Kid, then looked at similar sites like Bluey and
                Lego. Then Claude and I brainstormed the sections we found appealing and that best
                represent the brand. Out of that came a style sheet covering animation, transitions,
                sections and a lot more.
              </P>
              <P>
                I didn't ask Mary to imagine any of it. I built the style sheet as a working
                miniature of the home page and put it in front of her, and her reactions shaped it.
                You can scroll through it below, exactly as she saw it.
              </P>
            </Rise>
          </Prose>

          <Stagger className="mb-12 grid gap-4 md:grid-cols-3">
            {REFERENCES.map((r) => (
              <StaggerItem key={r.from}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <span className="inline-block rounded-md px-2 py-1 text-[12px] font-bold text-[#141414]" style={{ background: Y }}>
                    From {r.from}
                  </span>
                  <p className="mt-4 text-[15.5px] leading-[1.65] text-white/70">{r.took}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Wide>
            <RiseMedia>
              <StyleSheetFrame />
            </RiseMedia>
          </Wide>

          <div className="mt-16">
            <Label>What the drafts decided</Label>
            <div className="overflow-hidden rounded-2xl border border-white/8">
              {DECISIONS.map((d, i) => (
                <Rise key={d.asked} delay={i * 0.05}>
                  <div className={`grid gap-2 px-6 py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8 ${i ? "border-t border-white/8" : ""}`}>
                    <p className="text-[16px] text-white/45 line-through decoration-white/25">{d.asked}</p>
                    <p className="text-[16px] leading-[1.6] text-white/85">{d.decided}</p>
                  </div>
                </Rise>
              ))}
            </div>
          </div>
        </Section>

        {/* ── 04 the lettering ── */}
        <Section id="lettering">
          <Prose className="mb-12">
            <Rise>
              <SLabel n="04" t="The lettering" />
              <SHead white="A font I didn't like," accent="so I made my own." className="mb-6 max-w-[22ch]" />
              <P className="mb-5">
                I wasn't happy with the first headline font I was given. So I generated my own
                lettering, converted each letter to SVG in Figma, and uploaded the letters one by
                one. Every headline on the site is built from those letters, each one tilted and
                nudged a little so the words feel hand-made.
              </P>
              <P>
                When the videographer later needed a font for the animated series, I turned the same
                letters into a real typeface. Try it below: it is the same lettering, drawn the same
                way the site draws it.
              </P>
            </Rise>
          </Prose>
          <Wide>
            <RiseMedia>
              <MkhLettering />
            </RiseMedia>
          </Wide>
        </Section>

        {/* ── 05 what I built ── */}
        <Section id="did">
          <div className="mb-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-14">
          <Prose>
            <Rise>
              <SLabel n="05" t="What I built" />
              <SHead white="I built it," accent="and amazed myself." className="mb-6 max-w-[22ch]" />
              <P className="mb-5">
                I built the site in Astro, with GSAP for the animation, using Claude Code. And I was
                amazed. Not only by how it looked, but by how soon it came together, how little I
                knew about where to begin, and how many parts fell into place just by starting. The
                first full version, with every page and the characters alive, was ready within a day.
              </P>
              <P>
                Mary reviewed on the live link, section by section, and sent screenshots with notes.
                Every correction became a standing rule: “Mary Kids Hub”, not “Mary's”, headings two
                lines at most, and the hero never the same colour as the section after it.
              </P>
            </Rise>
          </Prose>
          <Rise delay={0.08}>
            <ToolStack
              columns={2}
              tools={[
                { id: "astro", role: "The site itself: fast pages, built from components" },
                { id: "gsap", role: "Every animation, scroll effect and transition" },
                { id: "claude", role: "Writing and testing the code with me" },
                { id: "chatgpt", role: "The headline lettering and the character sheets" },
                { id: "figma", role: "Turning the lettering into clean SVG letters" },
                { id: "gemini", role: "The green-screen character clips" },
                { id: "supabase", role: "Saving book club and contact forms" },
                { id: "vercel", role: "Hosting, on marykidshub.com" },
              ]}
            />
          </Rise>
          </div>
          <Wide>
            <ScreenWheel items={WHEEL} />
          </Wide>
        </Section>

        {/* ── 06 live characters ── */}
        <Section id="characters">
          <Prose className="mb-12">
            <Rise>
              <SLabel n="06" t="Live characters" />
              <SHead white="The characters walk" accent="out of the books." className="mb-6 max-w-[22ch]" />
              <P className="mb-5">
                This was the part I thought was impossible. What makes the Wimpy Kid site feel alive
                is its characters, and Mary's books already had theirs. So instead of animating
                stand-ins, I turned the book art itself into characters that stand on the page, idle,
                and act when you touch them.
              </P>
              <P>
                No single tool could do it. It took a chain: a character sheet, a video generator, a
                script to clean the footage, and the site to bring it back to life.
              </P>
            </Rise>
          </Prose>

          <Stagger className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE.map((s) => (
              <StaggerItem key={s.n}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full text-[14px] font-bold text-[#0B0B0B]" style={{ background: G }}>
                    {s.n}
                  </span>
                  <p className="mt-4 text-[18px] font-semibold text-white">{s.t}</p>
                  <p className="mt-2 text-[15.5px] leading-[1.65] text-white/65">{s.b}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {SHEETS.map((c, i) => (
              <RiseMedia key={c.name} delay={i * 0.05}>
                <Plate src={c.src} alt={`${c.name} character sheet`} caption={c.cap} ratio="3 / 2" imgClass="bg-white" />
              </RiseMedia>
            ))}
          </div>

          <RiseMedia className="mt-12">
            <div
              className="relative overflow-hidden rounded-3xl border px-4 pb-0 pt-10 sm:px-10"
              style={{ borderColor: `${Y}30`, background: `radial-gradient(ellipse at 50% 120%, ${Y}2A 0%, transparent 60%), #0C0F14` }}
            >
              <p className="mb-2 text-center text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: Y }}>
                The finished clips, as they play on the site
              </p>
              <p className="mx-auto mb-6 max-w-[46ch] text-center text-[15px] leading-[1.6] text-white/55">
                Keyed off the green screen, sped up and looped. These are four of the actions the
                characters perform.
              </p>
              <div className="grid grid-cols-2 items-end gap-x-4 gap-y-8 sm:grid-cols-4">
                {CLIPS.map((c) => (
                  <figure key={c.name} className="flex flex-col items-center">
                    <img src={c.src} alt={`${c.name}, ${c.act.toLowerCase()}`} loading="lazy" className="h-[220px] w-auto object-contain sm:h-[300px]" />
                    <figcaption className="mb-6 mt-3 text-center">
                      <span className="block text-[15px] font-semibold text-white">{c.name}</span>
                      <span className="block text-[13px] text-white/50">{c.act}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </RiseMedia>

          <Wide className="mt-12">
            <RiseMedia>
              <Browser
                src={siteJoeyLive}
                alt="Joey standing in front of his world scene, mid-action, with a speech bubble"
                caption="On the page: Joey stands in front of his scene, not boxed inside it, and his line sits level with his mouth. Both are placement rules Mary set."
              />
            </RiseMedia>
          </Wide>
        </Section>

        {/* ── 07 bottlenecks ── */}
        <Section id="bottlenecks">
          <Rise>
            <SLabel n="07" t="Bottlenecks" />
            <SHead white="Four places it stuck," accent="and the way round each." className="mb-12 max-w-[26ch]" />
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
                    <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>The way round</p>
                    <p className="mt-2 text-[16px] leading-[1.65] text-white/80">{b.fix}</p>
                  </div>
                </div>
              </Rise>
            ))}
          </div>
          <Wide className="mt-12">
            <RiseMedia>
              <Browser
                src={siteContact}
                alt="The Mary Kids Hub contact page"
                url="marykidshub.com/contact"
                caption="The contact form that sent nothing at launch. It now saves every message the moment someone presses send."
              />
            </RiseMedia>
          </Wide>
        </Section>

        {/* ── 08 what I'd do differently ── */}
        <Section id="differently">
          <Rise>
            <SLabel n="08" t="What I'd do differently" />
            <SHead white="I'd have started" accent="much earlier." className="mb-10 max-w-[24ch]" />
          </Rise>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <Rise>
              <div className="h-full rounded-2xl border p-8" style={{ borderColor: `${G}35`, background: `${G}0A` }}>
                <p className="text-[24px] font-semibold leading-[1.25] text-white">Start earlier</p>
                <p className="mt-4 text-[17px] leading-[1.7] text-white/75">
                  I sat on this idea for a while because I doubted it could be done. I don't do
                  that any more, and I've already stopped on other projects. My first response to
                  an idea now is to check what's possible and what it would take to pull it off,
                  and then begin.
                </p>
              </div>
            </Rise>
            <Stagger className="grid gap-4">
              {DIFFERENTLY.map((d) => (
                <StaggerItem key={d.t}>
                  <Card title={d.t}>{d.b}</Card>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Section>

        {/* ── 09 the result ── */}
        <Section id="result">
          <Prose>
            <Rise>
              <SLabel n="09" t="The result" />
              <SHead white="Every book," accent="finally in one place." className="mb-6 max-w-[24ch]" />
              <P>
                Mary Kids Hub now has a home. Readers and parents can find every book, meet the
                characters, join the book club and sign up for trainings in one place, on the Hub's
                own domain. The site went live four days after I started building it, and Mary was
                especially happy with how quickly it came together.
              </P>
            </Rise>
          </Prose>

          <Stagger className="mt-12 grid gap-4 sm:grid-cols-3">
            {RESULTS.map((r) => (
              <StaggerItem key={r.l}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <p className="font-['Outfit'] text-[36px] font-semibold leading-none tracking-[-0.03em] text-white">{r.v}</p>
                  <p className="mt-3 text-[15px] leading-[1.55] text-white/60">{r.l}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Wide className="mt-16">
            <Rise>
              <StoryTestimonial
                draft
                pull="Richard gave our books a home, and it feels as alive as the stories inside them."
                parts={[
                  {
                    label: "Before",
                    text: "We had the books, but nowhere that brought them together. Parents could hear about one book and never find the others, the book club or us.",
                  },
                  {
                    label: "Working together",
                    text: "He showed us a working style sheet before building anything, so we reacted to something real. Every note we sent became part of the site, and he moved fast.",
                  },
                  {
                    label: "After",
                    text: "The site was live within days. Everything about the Hub is in one place now, and the characters make children want to stay. I'd recommend Richard to anyone who wants something that feels alive.",
                  },
                ]}
                name="Mary Akanbi"
                role="Author and founder, Mary Kids Hub"
                initials="MA"
                character={clipEssie}
                characterAlt="Essie Lane, waving"
              />
            </Rise>
          </Wide>
        </Section>

        {/* ── 09 what it changed ── */}
        <Section id="changed" className="!pb-10">
          <Prose>
            <Rise>
              <SLabel n="10" t="What it changed in my process" />
              <SHead white="It gave me the workflow" accent="I now use for every website." className="mb-6 max-w-[24ch]" />
              <P className="mb-5">
                This project gave me the workflow I now use for every website I design. It's a
                version of the basic designer process: references, a style sheet the client can
                react to, the build in rounds, then review. I wrote every step down as I went, and
                that document now starts every website I build.
              </P>
              <P>Here is what I took from it.</P>
            </Rise>
          </Prose>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-2">
            <StaggerItem>
              <div className="h-full rounded-2xl border p-8" style={{ borderColor: `${G}35`, background: `${G}0A` }}>
                <p className="font-['Outfit'] text-[44px] font-semibold leading-none" style={{ color: G }}>1</p>
                <p className="mt-5 text-[24px] font-semibold leading-[1.25] text-white">Just start.</p>
                <p className="mt-3 text-[16px] leading-[1.65] text-white/70">
                  You will never see the infinite possibilities you can bring to life without taking
                  the first step.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border p-8" style={{ borderColor: `${G}35`, background: `${G}0A` }}>
                <p className="font-['Outfit'] text-[44px] font-semibold leading-none" style={{ color: G }}>2</p>
                <p className="mt-5 text-[24px] font-semibold leading-[1.25] text-white">Nothing is impossible.</p>
                <p className="mt-3 text-[16px] leading-[1.65] text-white/70">If you can think it, you can create it.</p>
              </div>
            </StaggerItem>
          </Stagger>
          <Rise className="mt-12">
            <p className="font-['Outfit'] text-[28px] font-semibold leading-[1.25] tracking-[-0.02em] text-white sm:text-[34px]">
              Never say it's impossible. <span style={{ color: G }}>Give it a try first.</span>
            </p>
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
