import { createFileRoute } from "@tanstack/react-router";
import { Container, Eyebrow, Section, SectionTitle } from "@/components/nova/Section";
import { FeatureGrid, PageHero } from "@/components/nova/PageShell";
import { PortalCta } from "@/components/nova/HomeSections";
import portal from "@/assets/portal-cta.jpg";

const title = "About — NOVA WORLD";
const description =
  "Nova World is building a multiplayer learning universe where play and mastery are the same action.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            We're building the <span className="text-aurora">learning universe</span>
          </>
        }
        lead="Games already teach children to master complex systems for hours at a time. Nova World points that force at things that matter — and refuses to make it feel like school."
        image={portal}
      />

      <Section className="bg-void pt-4">
        <Container>
          <Eyebrow>Principles</Eyebrow>
          <SectionTitle className="mb-12">How we build</SectionTitle>
          <FeatureGrid
            items={[
              { title: "Play is not a wrapper", body: "If a mechanic doesn't teach, it doesn't ship. If a lesson isn't fun, it gets redesigned." },
              { title: "Respect the player", body: "Children notice condescension instantly. Nova World is cinematic, ambitious and never babyish." },
              { title: "Earned, never bought", body: "Progress is proof of skill. Monetisation stays out of the progression loop." },
              { title: "Open to creators", body: "The universe grows fastest when the players themselves build the next world." },
              { title: "Parents as partners", body: "Transparency by default: what was played, what was learned, what you control." },
              { title: "Long horizon", body: "This is designed to grow into a platform: game, creator tools, classrooms and headsets." },
            ]}
          />
        </Container>
      </Section>

      <PortalCta />
    </>
  );
}
