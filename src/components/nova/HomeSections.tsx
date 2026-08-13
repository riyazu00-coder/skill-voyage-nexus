import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Award,
  Baby,
  Blocks,
  Bot,
  Compass,
  Eye,
  Gamepad2,
  GraduationCap,
  Headset,
  Lock,
  MessageSquareLock,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import aiMentor from "@/assets/ai-mentor.jpg";
import portal from "@/assets/portal-cta.jpg";
import { worlds, accentVar } from "@/data/worlds";
import { Container, Eyebrow, Section, SectionTitle } from "./Section";
import { NovaButton } from "./NovaButton";
import { Particles, Starfield } from "./Starfield";
import { TiltCard } from "./TiltCard";

/* ---------------------------------------------- 2. Overview */

export function OverviewSection() {
  const stats = [
    { k: "10", l: "Learning worlds" },
    { k: "600+", l: "Skill missions" },
    { k: "1", l: "AI mentor each" },
    { k: "∞", l: "Player creations" },
  ];

  return (
    <Section className="bg-void-scene">
      <Starfield density={35} className="opacity-70" />
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Eyebrow>The Nova Doctrine</Eyebrow>
            <SectionTitle>
              One universe.
              <br />
              <span className="text-aurora">Infinite skills.</span>
            </SectionTitle>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Nova World has one rule: nothing in the game is decoration. Every jump, trade, build
              and rescue is powered by a real concept — physics, code, anatomy, economics, language,
              climate. Children chase the win. The skill comes with it.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l} className="glass rounded-2xl p-4">
                  <p className="font-display text-2xl font-bold text-gold-grad">{s.k}</p>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Gamepad2,
                t: "Play first",
                b: "Cinematic worlds, live events and squads — the learning is inside the fun.",
              },
              {
                icon: Target,
                t: "Skill-locked progress",
                b: "Gear, ranks and new zones unlock through mastery, never through a wallet.",
              },
              {
                icon: Users,
                t: "Built together",
                b: "Co-op missions reward communication, planning and shared problem-solving.",
              },
              {
                icon: Sparkles,
                t: "Adapts to the child",
                b: "Difficulty, language and pacing tune themselves to each player's age and level.",
              },
            ].map((c) => (
              <TiltCard key={c.t}>
                <div className="glass edge-glow h-full rounded-3xl p-6">
                  <c.icon className="size-5 text-cyan" />
                  <h3 className="mt-4 font-display text-sm tracking-[0.14em] uppercase">{c.t}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{c.b}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 3. World selector */

export function WorldSelector() {
  const [active, setActive] = useState(0);
  const world = worlds[active]!;

  return (
    <Section id="worlds" className="bg-void">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40 transition-all duration-700"
        style={{
          background: `radial-gradient(60% 60% at 70% 30%, ${accentVar[world.accent]} 0%, transparent 65%)`,
        }}
      />
      <Container className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>World Select</Eyebrow>
            <SectionTitle>Choose your biome</SectionTitle>
          </div>
          <Link
            to="/worlds"
            className="group inline-flex items-center gap-2 font-display text-[0.7rem] tracking-[0.2em] uppercase text-cyan"
          >
            All worlds
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.35fr]">
          {/* selector rail */}
          <ul className="glass-strong max-h-[32rem] overflow-y-auto rounded-3xl p-2">
            {worlds.map((w, i) => (
              <li key={w.slug}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-all duration-300 ${
                    i === active ? "bg-secondary/70" : "hover:bg-secondary/40"
                  }`}
                >
                  <span
                    className="h-10 w-px shrink-0 rounded-full transition-all"
                    style={{
                      background: i === active ? accentVar[w.accent] : "var(--border)",
                      boxShadow: i === active ? `0 0 12px ${accentVar[w.accent]}` : "none",
                    }}
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-xs tracking-[0.16em] uppercase">
                      {w.name}
                    </span>
                    <span className="mt-1 block truncate text-xs text-muted-foreground">
                      {w.tag} · Ages {w.ageRange}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* stage */}
          <TiltCard strength={5}>
            <article className="glass relative h-full min-h-[30rem] overflow-hidden rounded-[2rem]">
              {worlds.map((w, i) => (
                <img
                  key={w.slug}
                  src={w.image}
                  alt={w.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className={`absolute inset-0 size-full object-cover transition-all duration-[1200ms] ${
                    i === active ? "scale-105 opacity-100" : "scale-100 opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/55 to-void/10" />
              <div className="scanlines absolute inset-0 opacity-30" />
              <div className="relative flex h-full min-h-[30rem] flex-col justify-end p-7 md:p-10">
                <p className="hud-label">{world.tag}</p>
                <h3 className="mt-3 text-2xl font-bold uppercase md:text-4xl">{world.name}</h3>
                <p className="mt-2 font-display text-xs tracking-[0.16em] text-gold-grad uppercase">
                  {world.tagline}
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {world.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {world.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border px-3 py-1.5 text-[0.7rem] text-foreground/80"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <NovaButton to={`/worlds/${world.slug}`} variant="ghost">
                    Enter {world.name}
                  </NovaButton>
                </div>
              </div>
            </article>
          </TiltCard>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 4. AI Mentor */

export function MentorSection() {
  return (
    <Section className="bg-void-scene">
      <Starfield density={45} />
      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl anim-pulse-glow"
              style={{ background: "var(--gradient-aurora)" }}
            />
            <div className="relative mx-auto max-w-md anim-float">
              <img
                src={aiMentor}
                alt="ORB, the floating AI mentor companion"
                loading="lazy"
                width={1024}
                height={1024}
                className="w-full rounded-[2rem]"
              />
              <div className="glass absolute -bottom-6 -right-2 w-56 rounded-2xl p-4 md:-right-8">
                <p className="hud-label">ORB · Mentor</p>
                <p className="mt-2 text-xs leading-relaxed text-foreground/90">
                  “Your bridge failed at the third pillar. Want to see the force map before you
                  rebuild?”
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <Eyebrow>AI Mentor</Eyebrow>
            <SectionTitle>
              Every child gets <span className="text-aurora">ORB</span>
            </SectionTitle>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              ORB is a companion in the world, not a chatbot in a corner. It flies beside the
              player, reads what they just tried, explains the concept behind the failure, and
              nudges them toward the next discovery.
            </p>
            <div className="mt-9 space-y-3">
              {[
                { icon: Bot, t: "Explains in the moment", b: "Context-aware hints tied to the exact mission step." },
                { icon: Compass, t: "Guides exploration", b: "Suggests the world or mission that fits the child's next skill." },
                { icon: Award, t: "Quizzes playfully", b: "Micro-challenges that confirm mastery before unlocking gear." },
                { icon: Baby, t: "Adapts to age", b: "Tone, vocabulary and difficulty scale with the player." },
              ].map((r) => (
                <div
                  key={r.t}
                  className="glass flex gap-4 rounded-2xl p-4 transition-transform duration-300 hover:translate-x-1"
                >
                  <r.icon className="mt-0.5 size-5 shrink-0 text-cyan" />
                  <div>
                    <h3 className="font-display text-xs tracking-[0.16em] uppercase">{r.t}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{r.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 5. Learn by doing */

const loop = [
  {
    k: "Gameplay",
    b: "The child enters a mission with a goal that matters inside the world: launch, rescue, build, trade.",
  },
  {
    k: "Challenge",
    b: "The goal cannot be brute-forced. A real concept stands in the way and must be understood.",
  },
  {
    k: "Skill",
    b: "ORB surfaces the idea at the exact moment it's needed, then the player applies it.",
  },
  {
    k: "Mastery",
    b: "Repeat under harder conditions. The skill graduates into a rank, a title and new access.",
  },
];

export function LearnLoopSection() {
  const [step, setStep] = useState(0);

  return (
    <Section className="bg-void">
      <Container className="relative">
        <div className="max-w-2xl">
          <Eyebrow>Learn by doing</Eyebrow>
          <SectionTitle>The loop that teaches</SectionTitle>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            No lectures. No worksheets pretending to be a game. A single four-beat loop drives every
            world in the universe.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <ol className="relative space-y-3">
            <span
              aria-hidden
              className="absolute left-[1.4rem] top-4 bottom-4 w-px"
              style={{ background: "var(--gradient-aurora)", opacity: 0.35 }}
            />
            {loop.map((s, i) => (
              <li key={s.k}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  onMouseEnter={() => setStep(i)}
                  className={`relative flex w-full items-center gap-5 rounded-2xl p-4 text-left transition-all duration-300 ${
                    step === i ? "glass-strong" : "hover:bg-secondary/40"
                  }`}
                >
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-full font-display text-xs"
                    style={{
                      background: step === i ? "var(--gradient-aurora)" : "var(--surface-2)",
                      color: step === i ? "var(--primary-foreground)" : "var(--muted-foreground)",
                    }}
                  >
                    {i + 1}
                  </span>
                  <span className="font-display text-sm tracking-[0.18em] uppercase">{s.k}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="glass edge-glow relative min-h-[19rem] overflow-hidden rounded-[2rem] p-8 md:p-10">
            <div className="scanlines absolute inset-0 opacity-25" />
            <div className="relative">
              <p className="hud-label">Step {step + 1} / 4</p>
              <h3 className="mt-4 text-2xl font-bold uppercase md:text-3xl">{loop[step]!.k}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                {loop[step]!.b}
              </p>
              <div className="mt-10 grid grid-cols-2 gap-3">
                {[
                  ["Mission", "Storm-proof the Foundry"],
                  ["Concept", "Load distribution"],
                  ["Attempts", "3 · improving"],
                  ["Unlock", "Junior Engineer II"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-border bg-surface/60 p-4">
                    <p className="text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground">
                      {k}
                    </p>
                    <p className="mt-1.5 text-sm text-foreground">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 6. Creator universe */

export function CreatorSection() {
  return (
    <Section className="bg-void-scene">
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <Eyebrow>Creator Universe</Eyebrow>
            <SectionTitle>
              Players become <span className="text-aurora">makers</span>
            </SectionTitle>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Nova World ships with the same tools its worlds were built from. Children design
              buildings, puzzles, robots, quests, AI characters and full learning experiences — then
              publish them into the universe through a safety review.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <NovaButton to="/create">Open Creator Studio</NovaButton>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Blocks, t: "World Builder", b: "Terrain, structures, physics props and logic gates." },
              { icon: Bot, t: "NPC Forge", b: "Give characters personality, dialogue and teaching goals." },
              { icon: Rocket, t: "Quest Scripter", b: "Chain objectives, rewards and skill checks visually." },
              { icon: ShieldCheck, t: "Safe Publishing", b: "AI + human review before anything goes live." },
            ].map((c, i) => (
              <TiltCard key={c.t}>
                <div
                  className="glass edge-glow h-full rounded-3xl p-6 anim-rise"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <c.icon className="size-5 text-gold" />
                  <h3 className="mt-4 font-display text-sm tracking-[0.14em] uppercase">{c.t}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{c.b}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 7. Parent command center */

export function ParentSection() {
  const bars = [
    { l: "Math & logic", v: 82 },
    { l: "Reading", v: 64 },
    { l: "Coding", v: 91 },
    { l: "Creativity", v: 73 },
    { l: "Collaboration", v: 58 },
  ];

  return (
    <Section className="bg-void">
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Parent Command Center</Eyebrow>
            <SectionTitle>See the skill, not just the screen time</SectionTitle>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              A calm mission-control view of what your child actually did: worlds visited, concepts
              practised, time spent, weekly momentum — plus the controls to shape all of it.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Weekly progress report",
                "Session & bedtime limits",
                "World and chat permissions",
                "Skill breakdown by subject",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-cyan" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <NovaButton to="/parents" variant="ghost">
                Preview the dashboard
              </NovaButton>
            </div>
          </div>

          <TiltCard strength={6}>
            <div className="glass-strong rounded-[2rem] p-6 md:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="hud-label">Guardian View</p>
                  <p className="mt-2 font-display text-sm tracking-[0.16em] uppercase">
                    Aria · Age 9
                  </p>
                </div>
                <span className="rounded-full border border-border px-3 py-1.5 text-[0.65rem] text-cyan">
                  This week
                </span>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3">
                {[
                  ["4h 20m", "Play time"],
                  ["11", "Missions"],
                  ["3", "New skills"],
                ].map(([k, l]) => (
                  <div key={l} className="rounded-2xl border border-border bg-surface/70 p-4">
                    <p className="font-display text-lg">{k}</p>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
                      {l}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 space-y-4">
                {bars.map((b) => (
                  <div key={b.l}>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{b.l}</span>
                      <span>{b.v}%</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${b.v}%`, background: "var(--gradient-aurora)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between rounded-2xl border border-border bg-surface/70 p-4">
                <div className="flex items-center gap-3">
                  <Lock className="size-4 text-gold" />
                  <p className="text-xs text-muted-foreground">Safe chat · Friends only</p>
                </div>
                <span className="h-5 w-9 rounded-full bg-primary/80 p-0.5">
                  <span className="block size-4 translate-x-4 rounded-full bg-foreground" />
                </span>
              </div>
            </div>
          </TiltCard>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 8. Educators */

export function EducatorSection() {
  return (
    <Section className="bg-void-scene">
      <Starfield density={30} />
      <Container className="relative">
        <div className="max-w-2xl">
          <Eyebrow>Teacher Mode</Eyebrow>
          <SectionTitle>Turn a classroom into a world</SectionTitle>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Spin up a private class world, assign quests instead of homework, and watch mastery
            appear live as students play together.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: GraduationCap,
              t: "Classrooms",
              b: "Invite a class, group into squads, set the worlds they can enter.",
            },
            {
              icon: Target,
              t: "Quests & assignments",
              b: "Pick missions by concept, set deadlines, review submitted builds.",
            },
            {
              icon: Users,
              t: "Live progress",
              b: "Per-student skill maps, class heatmaps and exportable reports.",
            },
          ].map((c) => (
            <TiltCard key={c.t}>
              <article className="glass edge-glow h-full rounded-3xl p-7">
                <c.icon className="size-5 text-cyan" />
                <h3 className="mt-5 text-lg font-bold uppercase">{c.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.b}</p>
              </article>
            </TiltCard>
          ))}
        </div>

        <div className="mt-10">
          <NovaButton to="/educators" variant="ghost">
            Educator overview
          </NovaButton>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 9. Safety */

export function SafetySection() {
  const items = [
    { icon: Baby, t: "Age-appropriate worlds", b: "Content, missions and matchmaking scoped to age bands." },
    { icon: Eye, t: "AI moderation", b: "Automated review of chat, builds and published creations." },
    { icon: MessageSquareLock, t: "Safe chat", b: "Filtered messaging with friends-only and off modes." },
    { icon: ShieldCheck, t: "Parental controls", b: "Time, world access, social settings and spending locks." },
    { icon: Lock, t: "Privacy-first design", b: "Minimal data collection, no profiling of children for ads." },
    { icon: Trophy, t: "No predatory mechanics", b: "No loot boxes, no gambling loops, no pay-to-win power." },
  ];

  return (
    <Section className="bg-void">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-px"
        style={{ background: "var(--gradient-aurora)", opacity: 0.4 }}
      />
      <Container className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Safe by design</Eyebrow>
            <SectionTitle>Protection built into the engine</SectionTitle>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Safety isn't a settings page bolted on at the end. It's part of how worlds, chat and
            publishing are architected.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <article
              key={s.t}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface/50 p-7 transition-colors hover:border-cyan/40"
            >
              <span
                aria-hidden
                className="absolute -right-10 -top-10 size-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: "var(--cyan)" }}
              />
              <s.icon className="size-5 text-cyan" />
              <h3 className="mt-5 font-display text-sm tracking-[0.14em] uppercase">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.b}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <NovaButton to="/safety" variant="ghost">
            Read our safety approach
          </NovaButton>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 10. Progression */

const ranks = [
  { t: "Junior Engineer", w: "Builder Island", pct: 100 },
  { t: "Space Pilot", w: "Space Academy", pct: 78 },
  { t: "AI Builder", w: "AI Laboratory", pct: 54 },
  { t: "Inventor", w: "Code District", pct: 41 },
  { t: "Explorer", w: "World Explorer", pct: 22 },
  { t: "Field Medic", w: "Medical City", pct: 9 },
];

export function ProgressionSection() {
  return (
    <Section className="bg-void-scene">
      <Container className="relative">
        <div className="max-w-2xl">
          <Eyebrow>Progression</Eyebrow>
          <SectionTitle>Titles you earn, not buy</SectionTitle>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Mastery converts into rank. Ranks unlock zones, tools, cosmetics and creator powers —
            and they show up in the parent report as real skills.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ranks.map((r, i) => (
            <TiltCard key={r.t}>
              <div className="glass edge-glow relative overflow-hidden rounded-3xl p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="hud-label">Rank {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 text-lg font-bold uppercase">{r.t}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{r.w}</p>
                  </div>
                  <span
                    className="grid size-11 place-items-center rounded-2xl"
                    style={{ background: "var(--gradient-aurora)", opacity: 0.9 }}
                  >
                    <Trophy className="size-5 text-primary-foreground" />
                  </span>
                </div>
                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${r.pct}%`, background: "var(--gradient-gold)" }}
                  />
                </div>
                <p className="mt-2 text-[0.7rem] text-muted-foreground">{r.pct}% mastery</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 11. AR / VR */

export function ImmersiveSection() {
  return (
    <Section className="bg-void">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            "radial-gradient(50% 60% at 20% 40%, var(--nebula) 0%, transparent 60%), radial-gradient(45% 55% at 85% 65%, var(--primary) 0%, transparent 60%)",
        }}
      />
      <Particles count={14} />
      <Container className="relative">
        <div className="glass-strong grain overflow-hidden rounded-[2.5rem] p-8 md:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <Eyebrow>On the roadmap</Eyebrow>
              <SectionTitle>Step inside the universe</SectionTitle>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                Nova World is being designed for headset and AR from the start: walk the surface of a
                planet, hold a beating heart in your hands, or watch your robot roll across your own
                living-room floor.
              </p>
              <p className="hud-label mt-8">In development · Not yet available</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Headset, t: "VR Expeditions", b: "Room-scale missions in Space Academy and Medical City." },
                { icon: Eye, t: "AR Companions", b: "ORB and player-built robots projected into real space." },
                { icon: Blocks, t: "Hand Building", b: "Grab, place and stress-test structures with your hands." },
                { icon: Rocket, t: "Cross-play", b: "Same account, same progress, screen or headset." },
              ].map((c) => (
                <div key={c.t} className="rounded-3xl border border-border bg-surface/60 p-6">
                  <c.icon className="size-5 text-cyan" />
                  <h3 className="mt-4 font-display text-xs tracking-[0.16em] uppercase">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------------------------------------------- 12. Final CTA */

export function PortalCta() {
  return (
    <section className="relative isolate grain flex min-h-[85svh] items-center overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={portal}
          alt=""
          loading="lazy"
          width={1920}
          height={1088}
          className="size-full object-cover anim-drift"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/45 to-void" />
      </div>
      <Starfield density={60} />
      <Particles count={20} />
      <Container className="relative text-center">
        <p className="hud-label justify-center">The portal is open</p>
        <h2 className="mx-auto mt-6 max-w-4xl text-balance text-[clamp(2.2rem,6.5vw,5rem)] leading-[0.95] font-black uppercase">
          Your universe is <span className="text-aurora">waiting</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          Step through, pick a world, meet your mentor. The first skill is minutes away.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <NovaButton to="/signup">Enter Nova World</NovaButton>
          <NovaButton to="/parents" variant="ghost">
            I'm a parent
          </NovaButton>
        </div>
      </Container>
    </section>
  );
}
