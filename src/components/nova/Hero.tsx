import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import heroUniverse from "@/assets/hero-universe.jpg";
import { NovaButton } from "./NovaButton";
import { Particles, Starfield } from "./Starfield";
import { worlds } from "@/data/worlds";

const biomes = [
  { label: "Neon City", top: "18%", left: "12%" },
  { label: "Rocket Base", top: "26%", left: "78%" },
  { label: "Ancient Ruins", top: "62%", left: "8%" },
  { label: "Bio Jungle", top: "70%", left: "82%" },
  { label: "AI Lab", top: "44%", left: "88%" },
];

export function Hero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setPointer({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    const onScroll = () => setScroll(Math.min(window.scrollY, 900));
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative isolate grain min-h-[100svh] overflow-hidden bg-void pt-28 pb-16"
    >
      {/* Background world */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          transform: `translate3d(${pointer.x * -22}px, ${pointer.y * -16 - scroll * 0.12}px, 0) scale(1.12)`,
          transition: "transform 600ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <img
          src={heroUniverse}
          alt="A vast glowing planet surrounded by floating learning biomes"
          width={1920}
          height={1088}
          className="size-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/25 to-void" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,transparent_0%,oklch(0.09_0.03_275/0.75)_100%)]" />
      </div>

      <Starfield density={90} />
      <Particles count={22} />

      {/* Holographic orbit rings */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 hidden size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/15 anim-spin-slow md:block"
        style={{ transform: `translate(-50%,-50%) rotateX(72deg)` }}
      />

      {/* Biome hotspots */}
      <div aria-hidden className="absolute inset-0 hidden lg:block">
        {biomes.map((b, i) => (
          <div
            key={b.label}
            className="absolute anim-float"
            style={{
              top: b.top,
              left: b.left,
              animationDelay: `${i * 1.3}s`,
              transform: `translate3d(${pointer.x * (18 + i * 6)}px, ${pointer.y * (14 + i * 4)}px, 0)`,
            }}
          >
            <div className="flex items-center gap-2">
              <span
                className="size-1.5 rounded-full"
                style={{ background: "var(--cyan)", boxShadow: "0 0 12px var(--cyan)" }}
              />
              <span className="glass rounded-full px-3 py-1 font-display text-[0.6rem] tracking-[0.22em] uppercase text-foreground/80">
                {b.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-11rem)] w-full max-w-7xl flex-col justify-center px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="hud-label anim-rise flex items-center gap-3">
            <span className="inline-block h-px w-10 bg-cyan/60" />
            Season 01 · The Universe Opens
          </p>

          <h1
            className="anim-rise mt-6 text-[clamp(2.5rem,7.5vw,6.2rem)] leading-[0.92] font-black uppercase"
            style={{ animationDelay: "80ms" }}
          >
            Play the future.
            <br />
            <span className="text-aurora">Learn the world.</span>
          </h1>

          <p
            className="anim-rise mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Nova World is a living multiplayer universe of cinematic worlds where children build,
            explore, compete and create — and every adventure builds a real skill they keep.
          </p>

          <div
            className="anim-rise mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "240ms" }}
          >
            <NovaButton to="/signup">Enter Nova World</NovaButton>
            <NovaButton to="/worlds" variant="ghost">
              Explore the Worlds
            </NovaButton>
          </div>

          <p
            className="anim-rise mt-8 font-display text-[0.65rem] tracking-[0.28em] uppercase text-muted-foreground"
            style={{ animationDelay: "320ms" }}
          >
            Built for Parents · Teachers · Creators
          </p>
        </div>

        {/* Floating world dock */}
        <div className="anim-rise mt-14 md:mt-20" style={{ animationDelay: "400ms" }}>
          <div className="glass edge-glow flex gap-3 overflow-x-auto rounded-3xl p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {worlds.slice(0, 6).map((w) => (
              <Link
                key={w.slug}
                to="/worlds/$slug"
                params={{ slug: w.slug }}
                className="group relative min-w-[9.5rem] shrink-0 overflow-hidden rounded-2xl border border-border"
              >
                <img
                  src={w.image}
                  alt={w.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-24 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-2.5">
                  <span className="block font-display text-[0.6rem] leading-tight tracking-[0.15em] uppercase text-foreground">
                    {w.name}
                  </span>
                  <span className="mt-0.5 block text-[0.6rem] text-cyan">{w.tag}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-muted-foreground anim-float"
      >
        <ChevronDown className="size-5" />
      </div>
    </div>
  );
}
