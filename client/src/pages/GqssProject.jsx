// src/pages/GqssProject.jsx
//
// Global QS Student Summit: event branding and website case study.
//
// Written in Richard's own voice. Facts are checked against the Summit project
// (HANDOVER.md, the code) and against the live organiser dashboard he shared
// (1,758 registrations, 21 countries, 1,229 attending cards, 1,757 emails).
// The rest (Africa 2035, the NIQS design studio, the rehearsal, Supabase) comes
// from his own telling of the project.
//
// The event belongs to the International Quantity Surveying Students' Forum,
// chaired by Oluwatosin Adebiyi. Richard designed the flyers and templates and
// built the system the event ran on.

import React from "react";
import { Link } from "react-router-dom";
import {
  PaintBoardIcon,
  Image01Icon,
  UserStar01Icon,
  UserGroupIcon,
  Megaphone01Icon,
  Ticket01Icon,
  QrCodeIcon,
  Calendar03Icon,
  LiveStreaming01Icon,
  Tv01Icon,
  Presentation01Icon,
  Mic01Icon,
  Megaphone02Icon,
  Flag01Icon,
  ThumbsUpIcon,
  StarIcon,
  Comment01Icon,
  Certificate01Icon,
  Idea01Icon,
} from "hugeicons-react";
import PageMeta from "../components/common/PageMeta";
import SectionToc from "../components/common/SectionToc";
import CaseHero from "../components/common/CaseHero";
import NextPair from "../components/common/NextPair";
import LiveEmbed from "../components/common/LiveEmbed";
import BuildSection from "../components/Home/BuildSection";
import GqssStudio from "../components/ProjectPage/GqssStudio";
import ToolStack from "../components/ProjectPage/ToolStack";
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

import heroImg from "../assets/GQSS/hero-desk.webp";
import africa2035 from "../assets/GQSS/africa-2035.webp";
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
import lanyard from "../assets/GQSS/event-lanyard.webp";
import questionGlass from "../assets/GQSS/question-glass.webp";
import oluwatosin from "../assets/GQSS/oluwatosin.webp";

const LIVE = "https://gqss26.vercel.app";
const BLUE = "#2F6BFF"; // the Summit's own blue, used lightly

/* ── data ────────────────────────────────────────────────────────────────── */

const NUMBERS = [
  { v: "1,758", l: "students registered" },
  { v: "21", l: "countries represented" },
  { v: "1,229", l: "“I'll be attending” cards made" },
  { v: "2,000+", l: "attendees on the day" },
];

const NEEDS = [
  {
    t: "The hosts run it themselves",
    b: "Whatever I delivered had to let the organisers do what they needed to do, and do it well, without waiting on me for every little change.",
  },
  {
    t: "No more remaking the same design",
    b: "I didn't have the time or the bandwidth to keep recreating the same template for every speaker, panelist and rep, so I had to find a better way.",
  },
  {
    t: "Every number in one place",
    b: "The organisers needed to see all their metrics from a single point: who registered, from which country, and how they heard about the summit.",
  },
  {
    t: "Talking to everyone, easily",
    b: "Reaching well over a thousand people had to be simple, so the hosts needed a way to email everyone from one place.",
  },
  {
    t: "Watching from anywhere",
    b: "The audience had to be able to watch live, either on the summit website or on YouTube, whichever suited them.",
  },
  {
    t: "Something to share and keep",
    b: "Every delegate needed a card to share before the day and a certificate to keep after it, both with their own name on them.",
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
    body: "The theme, the date, the speakers and the student associations behind the summit all live on one page. The programme shows every session in the visitor's own time zone, so a student in Nairobi and one in Lagos read the same schedule without doing any maths.",
    img: siteProgramme,
    alt: "The programme section with a time zone switcher",
    url: "gqss26.vercel.app",
  },
  {
    kicker: "Registration",
    title: "Sign up once, and only once",
    body: "A short form that asks only what the organisers needed to know: country, school, year of study, how they heard about it and what they hoped to get from it. Each email can only register once, so every number on the dashboard is a real person, not a repeat.",
    img: siteRegister,
    alt: "The registration page",
    url: "gqss26.vercel.app/register",
    stat: "1,758 registrations",
  },
  {
    kicker: "“I'll be attending” card",
    title: "Every delegate becomes a promoter",
    body: "After registering, delegates add a photo, check their name and school, and download a card in the summit's design to share on their own pages. Seven in ten of everyone who registered made one, which put the summit in front of their friends and classmates for free.",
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
    body: "Everyone who registers gets an email with the date, the time in their zone, how to watch, the flyer attached, and a nudge to make their attending card. If the first send ever missed someone, a scheduled job picks them up twice a day.",
    img: email,
    alt: "The confirmation email, shown with sample details",
    tall: true,
    stat: "1,757 emails sent",
  },
  {
    kicker: "Organiser dashboard",
    title: "The hosts could watch their summit grow",
    body: "A private dashboard shows registrations as they come in, by country, by year of study, by how people heard about the summit and what they were looking forward to. The organisers could search every registration, export the list, and email everyone from the broadcast tab, with a test send first so nothing went out by mistake.",
    img: dashboard,
    alt: "The organiser dashboard overview",
    url: "gqss26.vercel.app/admin",
  },
  {
    kicker: "Design studio",
    title: "The hosts made their own flyers",
    body: "Inside the dashboard, the organisers pick a template, type a name and title, add a photo, choose a flag and download a finished design. For the country reps they could make every flyer in one go. That one feature saved me from making about fifteen versions of the same design by hand.",
    img: studioAdmin,
    alt: "The design studio inside the organiser dashboard",
    url: "gqss26.vercel.app/admin",
  },
  {
    kicker: "Watch live",
    title: "The summit ran on the website itself",
    body: "The speakers joined a Zoom call that streamed to YouTube, and the stream came back onto the summit site. Registered delegates watched it there, with the programme beside the video showing which session was on and the live chat underneath. It was the first time I had run an event live on a website.",
    img: siteLive,
    alt: "The live page, where registered delegates watched the stream",
    url: "gqss26.vercel.app/live",
  },
  {
    kicker: "Feedback and certificate",
    title: "Feedback first, then your certificate",
    body: "After the summit everyone got a thank-you email. The certificate generator sat behind a short feedback form written by the organisers, so the forum heard honestly from the people who attended, and every attendee left with a certificate in their own name.",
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
    fix: "I updated the artwork and every page that morning, and built the live page so the YouTube stream played on the summit site itself, right beside the programme.",
  },
  {
    k: "The same afternoon",
    t: "The day registrations stopped",
    b: "With registrations pouring in, the storage I had started on hit the monthly limit of its free plan and shut. Nobody could register, and about 450 people who already had were locked inside it.",
    fix: "Twenty-one minutes later the form was working again on a new database, built so the same email can never be saved twice. Once the old store opened up, I copied those 450 people across with a migration tool. The honest cause was mine: I should have started on Supabase.",
  },
  {
    k: "On the day",
    t: "We tested, but not deeply enough",
    b: "We held a technical setup meeting before the summit to practise and test everything, but it wasn't in-depth enough. On the day, some people watching on YouTube couldn't hear the speakers.",
    fix: "I joined the Zoom call as backup and worked through it live. The setup meeting now goes much deeper, with a full run through Zoom, YouTube and the website well before the day.",
  },
];

const DIFFERENTLY = [
  {
    t: "Start on a real database",
    b: "Free storage is fine for a small event, and this was not a small event. I start on Supabase from day one now.",
  },
  {
    t: "Rehearse the whole chain",
    b: "A full test of Zoom, YouTube and the website together, a few days before, would have caught the sound problem early.",
  },
  {
    t: "Ask how big it could get",
    b: "The summit outgrew Zoom before it even happened. Asking about scale on the very first call saves a scramble later.",
  },
];

const MASTER = [
  {
    stage: "Stage one",
    when: "Before the event",
    note: "Getting people interested and signed up",
    items: [
      { i: PaintBoardIcon, t: "Event identity" },
      { i: Image01Icon, t: "Main flyer" },
      { i: UserStar01Icon, t: "Speaker flyers and bios" },
      { i: UserGroupIcon, t: "Sponsors and partners" },
      { i: Megaphone01Icon, t: "Announcements and countdown" },
      { i: Ticket01Icon, t: "“I'll be attending” card" },
      { i: QrCodeIcon, t: "How to register" },
      { i: Calendar03Icon, t: "Programme" },
    ],
  },
  {
    stage: "Stage two",
    when: "During the event",
    note: "Keeping the room, or the stream, together",
    items: [
      { i: LiveStreaming01Icon, t: "“We are live”" },
      { i: Tv01Icon, t: "Welcome screen" },
      { i: Presentation01Icon, t: "Presentation slides" },
      { i: Mic01Icon, t: "“Speaking now” and panel graphics" },
      { i: Megaphone02Icon, t: "Live announcements" },
      { i: Flag01Icon, t: "Backdrop, banners and tags" },
    ],
  },
  {
    stage: "Stage three",
    when: "After the event",
    note: "Closing well, and setting up the next one",
    items: [
      { i: ThumbsUpIcon, t: "Thank you for attending" },
      { i: StarIcon, t: "Testimonials" },
      { i: Comment01Icon, t: "Feedback" },
      { i: Certificate01Icon, t: "Certificates" },
      { i: Idea01Icon, t: "Next event announcement" },
    ],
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
  { id: "result", label: "The result" },
  { id: "changed", label: "What it changed" },
];

/* ── small pieces ────────────────────────────────────────────────────────── */

const P = ({ children, className = "" }) => (
  <p className={`text-[17px] leading-[1.75] text-white/70 sm:text-[18px] ${className}`}>{children}</p>
);

/* Text keeps to the page's column. Images alone may run a little wider, and
   only on screens with room for it. */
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

/* A tall capture (an email) in a fixed frame you can scroll inside. */
const TallFrame = ({ src, alt }) => (
  <div className="mx-auto max-w-[420px] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
    <div className="h-[540px] overflow-y-auto" data-lenis-prevent>
      <img src={src} alt={alt} loading="lazy" className="block w-full" />
    </div>
  </div>
);

const Feature = ({ f, i }) => {
  const flip = i % 2 === 1;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <Rise className={flip ? "lg:order-2" : ""}>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>
          {f.kicker}
        </p>
        <h3 className="mt-3 font-['Outfit'] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-[32px]">
          {f.title}
        </h3>
        <P className="mt-4">{f.body}</P>
        {f.stat && (
          <p className="mt-6 inline-flex rounded-full border px-4 py-1.5 text-[14px] font-semibold" style={{ borderColor: `${G}40`, color: G, background: `${G}10` }}>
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
            <img src={f.extra} alt={f.extraAlt} loading="lazy" className="absolute bottom-0 right-0 w-[34%] rounded-xl border border-white/15 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)]" />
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
        image={`https://richardenoch.com${flyer}`}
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
          imageAlt="The drawing-table scene behind the Global QS Student Summit website"
          badge="Global QS Student Summit · Event branding and website"
          title="Every failure is a building block."
          lead="An idea I had once shelved became the heart of a summit for 1,758 quantity surveying students from 21 countries. I designed the flyers and templates, and built the system the whole event ran on."
          focus="50% 50%"
          minHeight="100svh"
          width="max-w-[1400px]"
          meta={[
            { label: "Client", value: "International QS Students' Forum" },
            { label: "My role", value: "Event design, website and system" },
            { label: "Event", value: "14 November 2026, online" },
            { label: "Reach", value: "1,758 registered, 21 countries" },
          ]}
        />

        {/* ── 01 how it started ── */}
        <Section id="start" first>
          <Wide className="mb-16">
            <RiseMedia>
              <LiveEmbed src={LIVE} poster={siteHome} title="Global QS Student Summit" openLabel="Open the summit site" autoLoad />
            </RiseMedia>
          </Wide>

          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:gap-16">
            <Rise>
              <SLabel n="01" t="How it started" />
              <SHead white="Africa 2035 went so well that" accent="they wanted something bigger" className={HEAD} />
              <P className="mb-5">
                In April, the International Quantity Surveying Students' Forum hosted Africa 2035, a
                virtual roundtable for quantity surveying students, and I handled the design and the
                registration website. It went well, drawing 977 attendees against the forum's target of 1,000. There were a few glitches along the way,
                especially during registration, because the form was saving into a spreadsheet and
                entries weren't always getting through. We found the problem and fixed it.
              </P>
              <P>
                So when the forum, led by its Chairperson Oluwatosin Adebiyi, planned the Global
                Quantity Surveying Student Summit, the bar went up. The target was about 2,000
                attendees, with more countries involved, and they wanted something better. They
                brought me back for the flyers and the website.
              </P>
            </Rise>
            <RiseMedia delay={0.08}>
              <figure>
                <div className="overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
                  <img src={africa2035} alt="The Africa 2035 flyer" loading="lazy" className="block w-full" />
                </div>
                <figcaption className="mt-3 text-[14px] leading-[1.6] text-white/50">
                  Where it started: my flyer for Africa 2035, April 2026.
                </figcaption>
              </figure>
            </RiseMedia>
          </div>

          <Stagger className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {NUMBERS.map((n) => (
              <StaggerItem key={n.l}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <p className="font-['Outfit'] text-[38px] font-semibold leading-none tracking-[-0.03em] text-white">{n.v}</p>
                  <p className="mt-3 text-[15px] leading-[1.5] text-white/60">{n.l}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        {/* ── 02 the problem ── */}
        <Section id="problem">
          <Prose>
            <Rise>
              <SLabel n="02" t="The problem" />
              <SHead white="A bigger event meant" accent="a smoother experience for everyone" className={HEAD} />
              <P>
                This was a much bigger event, and it was going to need far more than Africa 2035
                did. I had to make sure everyone involved had a seamless experience, from the people
                hosting it to the students joining from home.
              </P>
            </Rise>
          </Prose>

          <Rise className="my-12">
            <figure
              className="relative overflow-hidden rounded-3xl border p-8 sm:p-12"
              style={{
                borderColor: `${G}30`,
                background: `radial-gradient(ellipse at 0% 0%, ${G}1A 0%, transparent 55%), linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.01))`,
              }}
            >
              {/* A glass question mark, cut out, large and tilted. */}
              <img
                src={questionGlass}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute right-[6%] top-1/2 hidden h-[118%] w-auto max-w-none -translate-y-1/2 rotate-[16deg] drop-shadow-[0_0_40px_rgba(163,230,53,0.35)] lg:block"
              />
              <p className="relative text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>
                The question I had to answer
              </p>
              <blockquote className="relative mt-5 max-w-[34ch] font-['Outfit'] text-[26px] font-semibold leading-[1.3] tracking-[-0.015em] text-white [text-wrap:balance] sm:text-[34px]">
                How do I give the hosts everything they need to run a summit for 2,000 people,
                largely without me, while every attendee has a smooth ride from registering to
                watching live?
              </blockquote>
              <figcaption className="relative mt-7 flex flex-wrap gap-2">
                {["The hosts", "The audience", "Me, the designer"].map((w) => (
                  <span key={w} className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[13.5px] font-medium text-white/70">
                    {w}
                  </span>
                ))}
              </figcaption>
            </figure>
          </Rise>

          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NEEDS.map((n) => (
              <StaggerItem key={n.t}>
                <Card title={n.t}>{n.b}</Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        {/* ── 03 the design ── */}
        <Section id="design">
          <Prose className="mb-12">
            <Rise>
              <SLabel n="03" t="The design" />
              <SHead white="One identity" accent="that could carry many faces" className={HEAD} />
              <P className="mb-5">
                The organisers sent their requirements, and I designed the identity from them: a blue
                hard hat on the drawing table, the flags of the countries behind it, and the logos of
                the student associations across the top, so every school could see itself in it.
              </P>
              <P>
                Then I designed every template the event would need: the keynote speaker, panelist,
                moderator and country rep flyers, a speaker profile with a full bio, the “I'll be
                attending” card and the certificate. Each one carries the same identity, and each one
                was built so a new face and name could drop straight in.
              </P>
            </Rise>
          </Prose>
          <Wide>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
              {DESIGNS_SET.map((d, i) => (
                <RiseMedia key={d.label} delay={i * 0.04}>
                  <figure>
                    <div className="overflow-hidden rounded-2xl border border-white/10" style={{ aspectRatio: "4 / 5" }}>
                      <img src={d.src} alt={`${d.label} design`} loading="lazy" className="h-full w-full object-cover object-top" />
                    </div>
                    <figcaption className="mt-3 text-[14px] font-semibold text-white/65">{d.label}</figcaption>
                  </figure>
                </RiseMedia>
              ))}
            </div>
          </Wide>
        </Section>

        {/* ── 04 the breakthrough ── */}
        <Section id="breakthrough">
          <Prose className="mb-12">
            <Rise>
              <SLabel n="04" t="The breakthrough" />
              <SHead white="This time I gave the website" accent="my actual design file" className={HEAD} />
              <P className="mb-5">
                I had tried something like this before. On the NIQS website, the admin side for the
                secretariat was meant to have a design studio, where staff could make their own
                flyers from templates. I gave the code a picture of each template and asked it to
                rebuild them, but it could only guess where everything went, and close was never
                close enough. My approach was incomplete, so I shelved it.
              </P>
              <P className="mb-5">
                For the Summit, that old problem came straight back. This time I gave my coding
                terminal access to my design file, and it reproduced the exact design on the web.
                Every position, size and colour came from the file instead of a guess, and the hosts
                could now make their own panelist, moderator, speaker and country rep designs, and
                even certificates, from the templates I had built into the admin side.
              </P>
              <P>
                You can try it below. It's the same studio the organisers used, running on the same
                artwork, so pick a template, change the name and watch it fill in.
              </P>
            </Rise>
          </Prose>
          <Wide>
            <RiseMedia>
              <GqssStudio />
            </RiseMedia>
          </Wide>
          <p className="mt-4 text-[14px] leading-[1.6] text-white/50">
            The sample name is made up. Add your own photo if you like: it's drawn in your browser
            and never uploaded.
          </p>
        </Section>

        {/* ── 05 what I built ── */}
        <Section id="built">
          <div className="mb-20 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-14">
            <Prose>
              <Rise>
                <SLabel n="05" t="What I built" />
                <SHead white="What started as a registration page" accent="grew into a system for the whole event" className={HEAD} />
                <P>
                  The site began as simple registration, but every week of the build the event asked
                  for a little more. Here is every part of it, and the job each one did.
                </P>
              </Rise>
            </Prose>
            <Rise delay={0.08}>
              <ToolStack
                columns={2}
                tools={[
                  { id: "figma", role: "The flyers, templates and certificate" },
                  { id: "claude", role: "Building the site and system with me" },
                  { id: "vercel", role: "Hosting the site and its functions" },
                  { id: "gsap", role: "The motion on the website" },
                ]}
              />
            </Rise>
          </div>
          <div className="space-y-24 lg:space-y-32">
            {FEATURES.map((f, i) => (
              <Feature key={f.title} f={f} i={i} />
            ))}
          </div>
          <Wide className="mt-24">
            <RiseMedia>
              <Browser src={siteReps} alt="The country representatives section of the summit site" url="gqss26.vercel.app" />
            </RiseMedia>
          </Wide>
          <p className="mt-3 text-[14px] leading-[1.6] text-white/50">
            The country representatives. Each country's student association put forward a student
            leader, and every rep's flyer was made in the design studio.
          </p>
        </Section>

        {/* ── 06 bottlenecks ── */}
        <Section id="bottlenecks">
          <Rise>
            <SLabel n="06" t="What went wrong" />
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

        {/* ── 07 differently ── */}
        <Section id="differently">
          <Rise>
            <SLabel n="07" t="What I'd do differently" />
            <SHead white="Three things I'd do" accent="before the next event" className={`${HEAD} !mb-10`} />
          </Rise>
          <Stagger className="grid gap-4 md:grid-cols-3">
            {DIFFERENTLY.map((d) => (
              <StaggerItem key={d.t}>
                <Card title={d.t}>{d.b}</Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        {/* ── 08 the result ── */}
        <Section id="result">
          <Prose>
            <Rise>
              <SLabel n="08" t="The result" />
              <SHead white="The summit ran on the system," accent="and the hosts ran the summit" className={HEAD} />
              <P>
                1,758 students from 21 countries registered, and more than 2,000 people joined on the
                day. The organisers tracked every registration, emailed everyone and made every
                speaker, panelist and rep flyer themselves, without coming back to me for each one.
                Delegates shared their attending cards, watched live on the site, and left with
                certificates in their own names. The forum also saw its social media following grow
                by 120% over the campaign.
              </P>
            </Rise>
          </Prose>
          <Rise className="mt-12">
            <QuoteCard
              quote="He didn't just make the event look good; he helped us communicate its value, build anticipation, and create a more engaging experience for our audience."
              highlights={[
                {
                  label: "Working together",
                  text: "Rather than simply executing instructions, he brought his expertise to the table and helped us identify what the event actually needed.",
                },
                {
                  label: "The impact",
                  text: "We recorded a remarkable 120% increase in our social media followers, benefited from a functional event dashboard, and had additional support for our live-streaming experience.",
                },
                {
                  label: "Her recommendation",
                  text: "I would confidently recommend him to major event organisers, international organisations, cross-continental initiatives, and businesses looking to elevate their digital presence.",
                },
              ]}
              photo={oluwatosin}
              name="Oluwatosin Adebiyi"
              initials="OA"
              role="Chairperson, International Quantity Surveying Students' Forum"
              org="Former Vice President, International Affairs, NAQSS Nigeria"
            />
          </Rise>
        </Section>

        {/* ── 09 what it changed ── */}
        <Section id="changed" className="!pb-10">
          <Prose>
            <Rise>
              <SLabel n="09" t="What it changed" />
              <SHead white="Every failure is a building block" accent="to the eventual success" className={HEAD} />
              <P className="mb-5">
                The idea I shelved on NIQS became the feature the Summit's organisers used most. The
                site started as simple registration, but it taught me to build the back end that
                manages the data: the dashboard, the emails, the studio and the certificates.
              </P>
              <P>
                Out of it, I put together a master list of every visual an event needs, from the
                first announcement to the thank-you.
              </P>
            </Rise>
          </Prose>

          {/* the master list, as a three-stage journey */}
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {MASTER.map((m, si) => (
              <Rise key={m.when} delay={si * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.025] p-5">
                  <div className="mb-5 flex items-start gap-4">
                    <span
                      className="shrink-0 rounded-xl border px-3.5 py-2 text-[13px] font-bold text-[#0B0B0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]"
                      style={{ background: "linear-gradient(180deg,#9BF23C 0%,#4E9A06 100%)", borderColor: "rgba(255,255,255,0.28)" }}
                    >
                      {m.stage}
                    </span>
                    <div className="pt-0.5">
                      <p className="text-[18px] font-semibold leading-tight text-white">{m.when}</p>
                      <p className="mt-1 text-[14px] leading-[1.45] text-white/50">{m.note}</p>
                    </div>
                  </div>
                  <ul className="grid gap-2.5">
                    {m.items.map(({ i: Icon, t }) => (
                      <li key={t} className="flex items-center gap-3.5 rounded-xl bg-white/[0.03] px-3.5 py-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: `${G}14`, color: G }}>
                          <Icon size={19} />
                        </span>
                        <span className="text-[15.5px] text-white/80">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Rise>
            ))}
          </div>

          {/* now a service */}
          <Rise className="mt-16">
            <div className="relative grid overflow-hidden rounded-3xl border lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]" style={{ borderColor: `${G}35`, background: `radial-gradient(ellipse at 100% 0%, ${G}1F 0%, transparent 55%), rgba(255,255,255,0.02)` }}>
              <div className="relative z-10 p-8 sm:p-12">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: G }}>Now a service</p>
              <p className="mt-4 max-w-[30ch] font-['Outfit'] text-[28px] font-semibold leading-[1.25] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-[36px]">
                Event branding is now something I offer, from the first flyer to the final certificate
              </p>
              <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.7] text-white/70">
                Physical or virtual, I can design your event as one complete experience, and build
                the website and tools behind it if you need them. To see what each package includes,
                take a look at the Services page.
              </p>
              <Link
                to="/services#event-branding"
                className="mt-8 inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-bold text-black transition-[filter] hover:brightness-110"
                style={{ background: "linear-gradient(180deg,#7BF003 0%,#3E7B00 100%)" }}
              >
                See the event branding service
              </Link>
              </div>
              {/* An event lanyard, large and tilted; its black ground melts into the panel. */}
              <div aria-hidden="true" className="relative hidden min-h-[380px] lg:block">
                <img
                  src={lanyard}
                  alt=""
                  loading="lazy"
                  className="absolute -bottom-16 -right-10 w-[118%] max-w-none rotate-[9deg] mix-blend-lighten"
                />
              </div>
            </div>
          </Rise>

          <Prose className="mt-12">
            <P className="!text-[15.5px] text-white/50">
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

        <Blend h={32} />
        <BuildSection compact />
        <div className="h-16 lg:hidden" />
      </div>
    </div>
  );
}
