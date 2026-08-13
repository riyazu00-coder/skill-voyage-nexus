import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { worlds } from "@/data/worlds";
import { Container, Section } from "@/components/nova/Section";
import { PageHero } from "@/components/nova/PageShell";
import { TiltCard } from "@/components/nova/TiltCard";
import { PortalCta } from "@/components/nova/HomeSections";

const title = "Worlds — NOVA WORLD";
const description =
  "Ten cinematic learning worlds: engineering, space, medicine, code, business, AI, geography, history, food science and survival.";

export const Route = createFileRoute("/worlds/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: WorldsPage,
});

function WorldsPage() {
  return (
    <>
      <PageHero
        eyebrow="World Atlas"
        title={
          <>
            Ten worlds. <span className="text-aurora">One universe.</span>
          </>
        }
        lead="Each world is a full game with its own physics, missions, ranks and mentor guidance — and its own set of real skills waiting at the end of the fun."
        image={worlds[0]!.image}
      />

      <Section className="bg-void pt-4">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {worlds.map((w, i) => (
              <TiltCard key={w.slug} strength={6}>
                <Link
                  to="/worlds/$slug"
                  params={{ slug: w.slug }}
                  className="group glass edge-glow relative block h-full overflow-hidden rounded-[1.75rem]"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={w.image}
                      alt={w.name}
                      loading={i < 3 ? "eager" : "lazy"}
                      width={1024}
                      height={768}
                      className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                    <span className="hud-label absolute left-5 top-5">{w.tag}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-bold uppercase">{w.name}</h2>
                      <ArrowUpRight className="size-4 shrink-0 text-cyan transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-1 font-display text-[0.65rem] tracking-[0.14em] text-gold-grad uppercase">
                      {w.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {w.description.slice(0, 118)}…
                    </p>
                    <p className="mt-5 text-[0.7rem] text-muted-foreground">Ages {w.ageRange}</p>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </Container>
      </Section>

      <PortalCta />
    </>
  );
}
