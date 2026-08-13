import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Container } from "./Section";
import { Starfield } from "./Starfield";
import { worlds } from "@/data/worlds";

const columns: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { to: "/worlds", label: "Explore Worlds" },
      { to: "/create", label: "Creator Studio" },
      { to: "/learn", label: "How Learning Works" },
      { to: "/signup", label: "Play Now" },
    ],
  },
  {
    title: "Worlds",
    links: worlds.slice(0, 5).map((w) => ({ to: `/worlds/${w.slug}`, label: w.name })),
  },
  {
    title: "Parents",
    links: [
      { to: "/parents", label: "Command Center" },
      { to: "/parents", label: "Screen-time Controls" },
      { to: "/safety", label: "Safety Overview" },
    ],
  },
  {
    title: "Educators",
    links: [
      { to: "/educators", label: "Teacher Mode" },
      { to: "/educators", label: "Classrooms & Quests" },
      { to: "/educators", label: "Progress Reports" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About Nova World" },
      { to: "/safety", label: "Safety Principles" },
      { to: "/login", label: "Sign In" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border bg-void pt-20 pb-10">
      <Starfield density={40} className="opacity-60" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-80 w-[70rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--gradient-aurora)" }}
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A massively multiplayer learning universe. Every mission, build and match teaches a
              real-world skill.
            </p>
            <p className="hud-label mt-6">Parents · Teachers · Creators</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-[0.7rem] tracking-[0.22em] uppercase text-foreground">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l, i) => (
                    <li key={`${l.to}-${i}`}>
                      <Link
                        to={l.to}
                        className="text-sm text-muted-foreground transition-colors hover:text-cyan"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Nova World. Working brand name — concept build.</p>
          <p>Designed for curious minds. No pay-to-win. No gambling mechanics.</p>
        </div>
      </Container>
    </footer>
  );
}
