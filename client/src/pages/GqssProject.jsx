// src/pages/GqssProject.jsx
//
// Global QS Student Summit — event branding and website case study.
//
// Written in Richard's own storytelling voice, following his LinkedIn Post 1
// ("Every failure is a building block"). Facts are checked against the Summit
// project (HANDOVER.md, the code, the commit history) and against the live
// organiser dashboard he shared on 26 Nov 2026 (1,758 registrations, 21
// countries, 1,229 attending cards, 1,757 confirmation emails). Details that
// only live in his account (the rehearsal, the Zoom backup, Supabase) come
// from his own telling of the project.
//
// The event belongs to the International Quantity Surveying Students' Forum,
// chaired by Oluwatosin Adebiyi. Richard designed the flyers and templates and
// built the system the event ran on.

import React from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/common/PageMeta";
import SectionToc from "../components/common/SectionToc";
import CaseHero from "../components/common/CaseHero";
import NextPair from "../components/common/NextPair";
import LiveEmbed from "../components/common/LiveEmbed";
import BuildSection from "../components/Home/BuildSection";
import GqssStudio from "../components/ProjectPage/GqssStudio";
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

import heroImg from "../assets/GQSS/flyer-hi.webp";
import flyer from "../assets/GQSS/flyer.webp";
import tplKeynote from "../assets/GQSS/tpl-keynote-speaker.webp";
import tplPanelist from "../assets/GQSS/tpl-panelist.webp";
import tplReps from "../assets/GQSS/tpl-meet-your-reps.webp";
import tplSpeaker from "../assets/GQSS/tpl-meet-your-speakers.webp";
import tplAttending from "../assets/GQSS/tpl-i-will-be-attending.webp";
import tplCertificate from "../assets/GQSS/tpl-certificate-of-participation.webp";
import siteHome from "../assets/GQSS/site-home.webp";
import siteProgramme from "../assets/GQSS/site-programme.webp";
import siteReps from "../assets/GQSS/site-reps.webp";
import siteRegister from "../assets/GQSS/site-register.webp";
import siteLive from "../assets/GQSS/site-live.webp";
import siteFeedback from "../assets/GQSS/site-feedback.webp";
import dashboard from "../assets/GQSS/dashboard.webp";
import cardMaker from "../assets/GQSS/card-maker.webp";
import cardSample from "../assets/GQSS/card-sample.webp";
import email from "../assets/GQSS/email.webp";
import studioAdmin from "../assets/GQSS/studio-admin.webp";
import studioBatch from "../assets/GQSS/studio-batch.webp";

const LIVE = "https://gqss26.vercel.app";
const BLUE = "#2F6BFF"; // the Summit's own blue, used lightly

/* ── data ────────────────────────────────────────────────────────────────── */

const NUMBERS = [
  { v: "1,758", l: "students registered" },
  { v: "21", l: "countries represented" },
  { v: "1,229", l: "“I'll be attending” cards made" },
  { v: "2,000+", l: "attendees on the day" },
];

const JOBS = [
  {
    t: "Register students across Africa",
    b: "Thousands of quantity surveying students in different countries and time zones, each signing up once, with nothing lost.",
  },
  {
    t: "Make people feel part of it",
    b: "Give every delegate something to share before the day, so the summit spreads through their own networks.",
  },
  {
    t: "Fifteen flyers from one template",
    b: "Every speaker, panelist, moderator and country rep needed their own flyer. Same design, different face and name, over and over.",
  },
  {
    t: "Let the hosts run it themselves",
    b: "Track registrations, email everyone, and make designs without calling the designer for every change.",
  },
  {
    t: "An audience too big for one call",
    b: "More people than a Zoom meeting can hold, watching from wherever they were.",
  },
  {
    t: "A certificate for everyone",
    b: "Every attendee wanted proof they were there, with their own name on it.",
  },
];

const DESIGNS_SET = [
  { src: flyer, label: "Main flyer" },
  { src: tplKeynote, label: "Keynote speaker" },
  { src: tplPanelist, label: "Panelist" },
  { src: tplReps, label: "Meet your reps" },
  { src: tplSpeaker, label: "Meet your speaker" },
  { src: tplAttending, label: "I'll be attending" },
];

const FEATURES = [
  {
    kicker: "The website",
    title: "One page that answers everything",
    body: "The theme, the date, the speakers and the nine student associations behind the summit. The programme shows every session in the visitor's own time zone, so a student in Nairobi and one in Lagos read the same schedule without doing maths.",
    img: siteProgramme,
    alt: "The programme section with a time zone switcher",
    url: "gqss26.vercel.app",
  },
  {
    kicker: "Registration",
    title: "Sign up once, and only once",
    body: "A short form that asks what the organisers actually needed to know: country, school, year of study, how they heard about it and what they hoped to get. Each email address can only register once, so the numbers on the dashboard are real people, not repeats.",
    img: siteRegister,
    alt: "The registration page",
    url: "gqss26.vercel.app/register",
    stat: "1,758 registrations",
  },
  {
    kicker: "“I'll be attending” card",
    title: "Every delegate becomes a promoter",
    body: "After registering, delegates add a photo, check their name and school, and download a card in the summit's design to share on their own pages. 70% of everyone who registered made one, which put the summit in front of their friends and classmates for free.",
    img: cardMaker,
    alt: "The attending card maker, with sample details",
    url: "gqss26.vercel.app/attending",
    stat: "1,229 cards made",
    extra: cardSample,
    extraAlt: "A finished attending card, made with sample details",
  },
  {
    kicker: "Confirmation emails",
    title: "A proper welcome in every inbox",
    body: "Every registration gets a confirmation email with the date, the time in their zone, how to watch, and the flyer attached, plus a nudge to make their attending card. Anyone the first send missed is picked up by a scheduled job twice a day.",
    img: email,
    alt: "The confirmation email, shown with sample details",
    tall: true,
    stat: "1,757 emails sent",
  },
  {
    kicker: "Organiser dashboard",
    title: "The hosts could see their summit grow",
    body: "A private dashboard showing registrations as they happen: by country, by year of study, how people heard about the summit and what they were looking forward to. The organisers could search every registration, export the list, and send a message to everyone from the broadcast tab, with a test send first so nothing went out by mistake.",
    img: dashboard,
    alt: "The organiser dashboard overview",
    url: "gqss26.vercel.app/admin",
  },
  {
    kicker: "Design studio",
    title: "The hosts made their own flyers",
    body: "Inside the dashboard, the organisers pick a template, type a name and title, add a photo, choose a flag and download a finished design. For the country reps they could generate every flyer at once. That one feature saved me making about fifteen versions of the same design by hand.",
    img: studioAdmin,
    alt: "The design studio inside the organiser dashboard",
    url: "gqss26.vercel.app/admin",
    extra: studioBatch,
    extraAlt: "A batch of saved rep designs, generated in one go",
  },
  {
    kicker: "Watch live",
    title: "The summit ran on the website",
    body: "Speakers joined a Zoom call that was streamed to YouTube, and the stream came back onto the summit site. Registered delegates watched it there, with the programme beside the video showing which session was on, and the live chat underneath. I had never run an event live on a site before.",
    img: siteLive,
    alt: "The live page, where registered delegates watched the stream",
    url: "gqss26.vercel.app/live",
  },
  {
    kicker: "Feedback and certificate",
    title: "Feedback first, then your certificate",
    body: "After the summit, everyone got a thank-you email. The certificate generator sat behind a seven-question feedback form written by the organisers, so the forum got honest feedback from the people who attended, and every attendee left with a certificate in their own name.",
    img: siteFeedback,
    alt: "The feedback and certificate page",
    url: "gqss26.vercel.app/feedback",
    extra: tplCertificate,
    extraAlt: "The certificate of participation design",
  },
];

const BOTTLENECKS = [
  {
    k: "Nine days to go",
    t: "A new date and a new platform",
    b: "The summit moved from Friday to Saturday, and from Zoom to YouTube, because the audience had outgrown a meeting room. Every flyer, the website and the emails still said the old date and the old platform.",
    fix: "I updated the artwork and every page that morning, and built the live page so the YouTube stream played on the summit site itself, with the programme beside it.",
  },
  {
    k: "The same afternoon",
    t: "The day registrations stopped",
    b: "With registrations pouring in, the storage I'd started on hit the monthly limit of its free plan and shut. Nobody could register, and about 450 people who already had were locked inside it.",
    fix: "Twenty-one minutes later the form was working again on a new database, built so the same email can never be saved twice. Once the old store opened again, I copied those 450 people across with a migration tool. The honest cause was mine: I should have started on Supabase.",
  },
  {
    k: "On the day",
    t: "We never rehearsed the technology",
    b: "There was no technical run-through before the summit. On the day, some people watching on YouTube couldn't hear the speakers.",
    fix: "I joined the Zoom call as backup and worked through it live. Now a technical setup meeting, well before the day, is a fixed step on every event I take on.",
  },
];

const DIFFERENTLY = [
  {
    t: "Start on a real database",
    b: "Free storage was fine for a small event. This wasn't a small event. Supabase from day one, every time now.",
  },
  {
    t: "Rehearse the stream",
    b: "One full test of the Zoom, YouTube and website chain a few days before would have caught the sound problem.",
  },
  {
    t: "Plan for scale early",
    b: "The summit outgrew Zoom before it happened. Asking how big it could get, on the first call, saves a scramble later.",
  },
];

const MASTER = [
  {
    when: "Before",
    items: ["Event identity", "Main flyer", "Speaker flyers and bios", "Sponsors and partners", "Announcements and countdown", "“I'll be attending” card", "How to register", "Programme"],
  },
  {
    when: "During",
    items: ["“We are live”", "Welcome screen", "Presentation slides", "“Speaking now” and panel graphics", "Live announcements", "Backdrop, banners and tags for physical events"],
  },
  {
    when: "After",
    items: ["Thank you for attending", "Testimonials", "Feedback", "Certificates", "Next event announcement"],
  },
];

const PACKAGES = [
  {
    n: "Ignite",
    b: "The event identity, the main flyer and everything you need to announce it.",
  },
  {
    n: "Showcase",
    b: "Everything in Ignite, plus speaker flyers, and every visual for during and after the event.",
  },
  {
    n: "Flagship",
    b: "Everything in Showcase, plus the event website, the design studio and the organiser dashboard. What the Summit had.",
  },
];

const SECTIONS = [
  { id: "start", label: "How it started" },
  { id: "problem", label: "The problem" },
  { id: "design", label: "The design" },
  { id: "breakthrough", label: "The breakthrough" },
  { id: "built", label: "What I built" },
  { id: "bottlenecks", label: "What went wrong" },
  { id: "differently", label: "What I'd change" },
  { id: "changed", label: "What it changed" },
];

/* ── small pieces ────────────────────────────────────────────────────────── */

const P = ({ children, className = "" }) => (
  <p className={`text-[16px] leading-[1.75] text-white/60 ${className}`}>{children}</p>
);

const Browser = ({ src, alt, url, className = "" }) => (
  <div className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0C0F14] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ${className}`}>
    <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      {url && <span className="ml-3 truncate text-[11px] text-white/40">{url}</span>}
    </div>
    <img src={src} alt={alt} loading="lazy" className="block w-full" />
  </div>
);

/* A tall capture (an email) shown in a fixed frame you can scroll inside. */
const TallFrame = ({ src, alt }) => (
  <div className="mx-auto max-w-[420px] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
    <div className="h-[540px] overflow-y-auto">
      <img src={src} alt={alt} loading="lazy" className="block w-full" />
    </div>
  </div>
);

const Feature = ({ f, i }) => {
  const flip = i % 2 === 1;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Rise className={flip ? "lg:order-2" : ""}>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>
          {f.kicker}
        </p>
        <h3 className="mt-3 font-['Outfit'] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[32px]">
          {f.title}
        </h3>
        <P className="mt-4">{f.body}</P>
        {f.stat && (
          <p
            className="mt-6 inline-flex rounded-full border px-4 py-1.5 text-[13px] font-semibold"
            style={{ borderColor: `${G}40`, color: G, background: `${G}10` }}
          >
            {f.stat}
          </p>
        )}
      </Rise>
      <RiseMedia delay={0.06} className={flip ? "lg:order-1" : ""}>
        {f.tall ? (
          <TallFrame src={f.img} alt={f.alt} />
        ) : f.extra ? (
          <div className="relative pb-10 pr-6 sm:pr-10">
            <Browser src={f.img} alt={f.alt} url={f.url} />
            <img
              src={f.extra}
              alt={f.extraAlt}
              loading="lazy"
              className="absolute bottom-0 right-0 w-[34%] rounded-xl border border-white/15 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)]"
            />
          </div>
        ) : (
          <Browser src={f.img} alt={f.alt} url={f.url} />
        )}
      </RiseMedia>
    </div>
  );
};

/* ── page ────────────────────────────────────────────────────────────────── */

export default function GqssProject() {
  return (
    <div className="relative min-h-screen bg-[#07090C] font-['Outfit'] text-white">
      <PageMeta
        title="Global QS Student Summit: Event branding and website"
        description="1,758 students from 21 countries. I designed the flyers and templates, and built the system the summit ran on: registration, emails, an organiser dashboard, a design studio for the hosts, certificates and a live stream on the site."
        image={`https://richardenoch.com${heroImg}`}
        url="/projects/global-qs-student-summit"
      />

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-60 -top-20 h-[500px] w-[500px] rounded-full blur-[160px]" style={{ background: `${BLUE}22` }} />
        <div className="absolute -right-60 top-1/2 h-[420px] w-[420px] rounded-full blur-[140px]" style={{ background: `${G}10` }} />
      </div>

      <SectionToc sections={SECTIONS} />

      <div className="relative z-10">
        <CaseHero
          image={heroImg}
          imageAlt="The Global QS Student Summit flyer: a blue hard hat on construction drawings"
          badge="Global QS Student Summit · Event branding and website"
          title="Every failure is a building block."
          lead="An idea I once shelved became the heart of a summit for 1,758 quantity surveying students from 21 countries. I designed the flyers and templates, and built the system the whole event ran on."
          focus="50% 35%"
          meta={[
            { label: "Client", value: "International QS Students' Forum" },
            { label: "My role", value: "Event design, website and system" },
            { label: "Event", value: "14 November 2026, online" },
            { label: "Reach", value: "1,758 registered · 21 countries" },
          ]}
        />

        {/* ── 01 how it started ── */}
        <Section id="start" width="bleed" first>
          <RiseMedia className="mb-16">
            <LiveEmbed src={LIVE} poster={siteHome} title="Global QS Student Summit" openLabel="Open the summit site" />
          </RiseMedia>

          <Prose>
            <Rise>
              <SLabel n="01" t="How it started" />
              <SHead white="I had tried this once," accent="and it didn't work." className="mb-6 max-w-[22ch]" />
              <P className="mb-5">
                A while back, I tried to let a client recreate their own event designs from templates
                on a website. It didn't work. My approach was incomplete, so I shelved it.
              </P>
              <P className="mb-5">
                In April I designed for Africa 2035, a roundtable for quantity surveying students
                hosted by the International Quantity Surveying Students' Forum. After it, the forum
                wanted something bigger and better: a full summit, with students joining from across
                the continent.
              </P>
              <P>
                The Global Quantity Surveying Student Summit was anchored by the forum's Chairperson,
                Oluwatosin Adebiyi. I was brought in for the flyers and the website, and that old
                problem came straight back.
              </P>
            </Rise>
          </Prose>

          <Stagger className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {NUMBERS.map((n) => (
              <StaggerItem key={n.l}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <p className="font-['Outfit'] text-[38px] font-semibold leading-none tracking-[-0.03em] text-white">{n.v}</p>
                  <p className="mt-3 text-[13px] leading-[1.5] text-white/45">{n.l}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        {/* ── 02 the problem ── */}
        <Section id="problem" width="narrow">
          <Rise>
            <SLabel n="02" t="The problem" />
            <SHead white="A flyer was never going" accent="to be enough." className="mb-6 max-w-[24ch]" />
            <Prose className="mb-12">
              <P>
                The brief said flyers and a website. But an online summit of this size has a lot of
                moving parts, and every one of them lands on someone's desk. Here is what the event
                actually needed.
              </P>
            </Prose>
          </Rise>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {JOBS.map((j) => (
              <StaggerItem key={j.t}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <p className="text-[17px] font-semibold leading-[1.35] text-white">{j.t}</p>
                  <p className="mt-3 text-[14px] leading-[1.65] text-white/55">{j.b}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        {/* ── 03 the design ── */}
        <Section id="design" width="bleed">
          <Prose className="mb-12">
            <Rise>
              <SLabel n="03" t="The design" />
              <SHead white="One identity," accent="many faces." className="mb-6 max-w-[20ch]" />
              <P className="mb-5">
                The organisers sent their requirements, and I designed the identity from them: the
                blue hard hat on the drawing table, the flags of the countries behind it, and the
                logos of the student associations across the top, so every school could see itself
                in it.
              </P>
              <P>
                Then I designed every template the event would need. A keynote speaker flyer, a
                panelist flyer, a moderator flyer, one for the country reps, a speaker profile with a
                full bio, the “I'll be attending” card and the certificate. Each one is the same
                identity, built so a new face and name could drop straight in.
              </P>
            </Rise>
          </Prose>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {DESIGNS_SET.map((d, i) => (
              <RiseMedia key={d.label} delay={i * 0.04}>
                <figure>
                  <div className="overflow-hidden rounded-xl border border-white/10" style={{ aspectRatio: "4 / 5" }}>
                    <img src={d.src} alt={`${d.label} design`} loading="lazy" className="h-full w-full object-cover object-top" />
                  </div>
                  <figcaption className="mt-2.5 text-[12px] font-semibold text-white/60">{d.label}</figcaption>
                </figure>
              </RiseMedia>
            ))}
          </div>
        </Section>

        {/* ── 04 the breakthrough ── */}
        <Section id="breakthrough" width="bleed">
          <Prose className="mb-12">
            <Rise>
              <SLabel n="04" t="The breakthrough" />
              <SHead white="This time, I handed over" accent="the design file itself." className="mb-6 max-w-[22ch]" />
              <P className="mb-5">
                Last time, the website was copying a picture of my design and guessing where
                everything went. Close was not good enough, so it never looked right.
              </P>
              <P className="mb-5">
                This time I gave my coding terminal access to my design file, and it reproduced the
                exact design on the web. Every position, every size, every colour came from the file,
                not from a guess. The hosts could now make their own panelist, moderator, speaker and
                country rep designs, and even certificates, from the templates I'd built into the
                admin side.
              </P>
              <P>
                You can try it below. It is the same studio the organisers used, running on the same
                artwork. Pick a template, change the name and watch it fill in.
              </P>
            </Rise>
          </Prose>
          <RiseMedia>
            <GqssStudio />
          </RiseMedia>
          <p className="mt-4 text-[13px] leading-[1.6] text-white/40">
            The sample name is made up. Add your own photo if you like: it is drawn in your browser
            and never uploaded.
          </p>
        </Section>

        {/* ── 05 what I built ── */}
        <Section id="built" width="bleed">
          <Prose className="mb-16">
            <Rise>
              <SLabel n="05" t="What I built" />
              <SHead white="It started as a registration page." accent="It became the whole event." className="mb-6 max-w-[24ch]" />
              <P>
                The site started as simple registration, but every week of the build the event asked
                for a little more. Here is every part of it, and the job each one did.
              </P>
            </Rise>
          </Prose>
          <div className="space-y-24 lg:space-y-32">
            {FEATURES.map((f, i) => (
              <Feature key={f.title} f={f} i={i} />
            ))}
          </div>
          <RiseMedia className="mt-24">
            <Browser src={siteReps} alt="The country representatives section of the summit site" url="gqss26.vercel.app" />
          </RiseMedia>
          <p className="mt-3 text-[13px] leading-[1.6] text-white/40">
            The country representatives. Each country's student association put forward a student
            leader, and the reps' flyers were made in the design studio.
          </p>
        </Section>

        {/* ── 06 bottlenecks ── */}
        <Section id="bottlenecks" width="narrow">
          <Rise>
            <SLabel n="06" t="What went wrong" />
            <SHead white="Not everything went to plan." accent="Here's what broke." className="mb-12 max-w-[24ch]" />
          </Rise>
          <div className="space-y-5">
            {BOTTLENECKS.map((b, i) => (
              <Rise key={b.t} delay={i * 0.04}>
                <div className="grid gap-6 rounded-2xl border border-white/8 bg-white/[0.025] p-7 md:grid-cols-2 md:gap-10">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/35">{b.k}</p>
                    <p className="mt-2 text-[20px] font-semibold leading-[1.3] text-white">{b.t}</p>
                    <p className="mt-3 text-[15px] leading-[1.65] text-white/55">{b.b}</p>
                  </div>
                  <div className="border-t border-white/8 pt-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>
                      How I got round it
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.65] text-white/75">{b.fix}</p>
                  </div>
                </div>
              </Rise>
            ))}
          </div>
        </Section>

        {/* ── 07 differently ── */}
        <Section id="differently" width="narrow">
          <Rise>
            <SLabel n="07" t="What I'd do differently" />
            <SHead white="Three things I'd do" accent="before the next one." className="mb-10 max-w-[24ch]" />
          </Rise>
          <Stagger className="grid gap-4 md:grid-cols-3">
            {DIFFERENTLY.map((d) => (
              <StaggerItem key={d.t}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <p className="text-[17px] font-semibold leading-[1.35] text-white">{d.t}</p>
                  <p className="mt-3 text-[14px] leading-[1.65] text-white/55">{d.b}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        {/* ── 08 what it changed ── */}
        <Section id="changed" width="narrow">
          <Prose>
            <Rise>
              <SLabel n="08" t="What it changed" />
              <SHead white="Every failure is a building block" accent="to the eventual success." className="mb-6 max-w-[24ch]" />
              <P className="mb-5">
                The idea I shelved became the feature the organisers used most. The site started as
                simple registration, but it taught me to build the back end that manages the data:
                the dashboard, the emails, the studio and the certificates.
              </P>
              <P>
                And out of this I built a master list of every visual an event needs, from the first
                announcement to the thank-you.
              </P>
            </Rise>
          </Prose>

          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {MASTER.map((m) => (
              <StaggerItem key={m.when}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>
                    {m.when} the event
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.5] text-white/70">
                    {m.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Prose className="mt-16">
            <Rise>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">Now a service</p>
              <p className="font-['Outfit'] text-[26px] font-semibold leading-[1.25] tracking-[-0.02em] text-white">
                Event branding, before, during and after, in three packages.
              </p>
            </Rise>
          </Prose>
          <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
            {PACKAGES.map((p, i) => (
              <StaggerItem key={p.n}>
                <div
                  className="h-full rounded-2xl border p-6"
                  style={
                    i === 2
                      ? { borderColor: `${G}45`, background: `${G}0D` }
                      : { borderColor: "rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.025)" }
                  }
                >
                  <p className="text-[20px] font-semibold text-white">{p.n}</p>
                  <p className="mt-3 text-[14px] leading-[1.65] text-white/60">{p.b}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Rise className="mt-10">
            <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-white/8 bg-white/[0.025] p-7">
              <p className="flex-1 text-[17px] leading-[1.5] text-white/80">
                Have an event coming up, physical or virtual? Tell me about it and we'll shape a package.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[14.5px] font-bold text-black transition-[filter] hover:brightness-110"
                style={{ background: "linear-gradient(180deg,#7BF003 0%,#3E7B00 100%)" }}
              >
                Tell me about your event
              </Link>
            </div>
          </Rise>

          <Prose className="mt-12">
            <P className="text-[15px] text-white/45">
              Thank you to the International Quantity Surveying Students' Forum and to Oluwatosin
              Adebiyi for the privilege.
            </P>
          </Prose>
        </Section>

        <NextPair
          inCategory={{
            to: "/website-design",
            title: "More website work",
            blurb: "Other sites, other briefs: the websites index.",
          }}
        />

        <Blend />
        <BuildSection />
        <div className="h-16 lg:hidden" />
      </div>
    </div>
  );
}
