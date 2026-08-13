import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { worldBySlug, worlds } from "@/data/worlds";
import { Container, Eyebrow, Section, SectionTitle } from "@/components/nova/Section";
import { PageHero } from "@/components/nova/PageShell";
import { NovaButton } from "@/components/nova/NovaButton";
import { TiltCard } from "@/components/nova/TiltCard";

export const Route = createFileRoute("/worlds/$slug")({
  loader: ({ params }) => {
    const world = worldBySlug(params.slug);
    if (!world) throw notFound();
    return { world };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "World not found — NOVA WORLD" }, { name: "robots", content: "noindex" }],
      };
    }
    const { world } = loaderData;
    const title = `${world.name} — NOVA WORLD`;
    const description = `${world.tagline} ${world.description.slice(0, 110)}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: WorldDetail,
});

function WorldDetail() {
  const { world } = Route.useLoaderData();
  const others = worlds.filter((w) => w.slug !== world.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`World · ${world.tag}`}
        title={world.name}
        lead={world.description}
        image={world.image}
      >
        <div className="flex flex-wrap gap-4">
          <NovaButton to="/signup">Play {world.name}</NovaButton>
          <NovaButton to="/worlds" variant="ghost">
            <ArrowLeft className="size-3.5" /> All worlds
          </NovaButton>
        </div>
      </PageHero>

      <Section className="bg-void pt-4">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="glass edge-glow rounded-[2rem] p-8 md:p-10">
              <Eyebrow>Skills earned here</Eyebrow>
              <SectionTitle className="text-2xl md:text-3xl">{world.tagline}</SectionTitle>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {world.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-2xl border border-border bg-surface/60 px-4 py-3 text-sm"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-[2rem] p-8 md:p-10">
              <Eyebrow>Featured missions</Eyebrow>
              <ol className="mt-7 space-y-4">
                {world.missions.map((m, i) => (
                  <li key={m} className="flex items-center gap-4">
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-full font-display text-[0.65rem]"
                      style={{ background: "var(--gradient-aurora)", color: "var(--primary-foreground)" }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm">{m}</span>
                  </li>
                ))}
              </ol>
              <p className="hud-label mt-8">Recommended ages {world.ageRange}</p>
            </div>
          </div>

          <div className="mt-16">
            <Eyebrow>Travel onward</Eyebrow>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {others.map((w) => (
                <TiltCard key={w.slug} strength={6}>
                  <Link
                    to="/worlds/$slug"
                    params={{ slug: w.slug }}
                    className="group glass edge-glow block overflow-hidden rounded-3xl"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={w.image}
                        alt={w.name}
                        loading="lazy"
                        width={1024}
                        height={768}
                        className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                    </div>
                    <div className="p-5">
                      <p className="hud-label">{w.tag}</p>
                      <h3 className="mt-2 font-display text-sm tracking-[0.14em] uppercase">
                        {w.name}
                      </h3>
                    </div>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
