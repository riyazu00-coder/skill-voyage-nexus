import type { ReactNode } from "react";
import { Container } from "./Section";
import { Particles, Starfield } from "./Starfield";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate grain overflow-hidden bg-void pt-36 pb-20 md:pt-44 md:pb-28">
      {image ? (
        <div aria-hidden className="absolute inset-0 -z-10">
          <img
            src={image}
            alt=""
            loading="lazy"
            className="size-full object-cover opacity-45 anim-drift"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/60 to-void" />
        </div>
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10 bg-void-scene" />
      )}
      <Starfield density={55} />
      <Particles count={12} />
      <Container className="relative">
        <p className="hud-label flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-cyan/60" />
          {eyebrow}
        </p>
        <h1 className="anim-rise mt-6 max-w-4xl text-balance text-[clamp(2rem,5.5vw,4.25rem)] leading-[0.98] font-black uppercase">
          {title}
        </h1>
        <p className="anim-rise mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {lead}
        </p>
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}

export function FeatureGrid({
  items,
}: {
  items: { title: string; body: string; meta?: string }[];
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <article
          key={item.title}
          className="glass edge-glow relative overflow-hidden rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1"
        >
          <span className="font-display text-[0.65rem] tracking-[0.3em] text-cyan">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 text-lg font-bold uppercase tracking-wide">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          {item.meta && <p className="hud-label mt-5">{item.meta}</p>}
        </article>
      ))}
    </div>
  );
}
