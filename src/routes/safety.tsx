import { createFileRoute } from "@tanstack/react-router";
import { Container, Eyebrow, Section, SectionTitle } from "@/components/nova/Section";
import { FeatureGrid, PageHero } from "@/components/nova/PageShell";
import { PortalCta, SafetySection } from "@/components/nova/HomeSections";

const title = "Safe by Design — NOVA WORLD";
const description =
  "Age-appropriate worlds, AI moderation, safe chat, parental controls and a privacy-first architecture with no gambling or pay-to-win mechanics.";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: SafetyPage,
});

function SafetyPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety"
        title={
          <>
            Designed for children <span className="text-aurora">from the first line</span>
          </>
        }
        lead="A universe this open only works if safety is structural. These are the principles the platform is being engineered around."
      />

      <SafetySection />

      <Section className="bg-void-scene pt-4">
        <Container>
          <Eyebrow>Our commitments</Eyebrow>
          <SectionTitle className="mb-12">What we will and won't do</SectionTitle>
          <FeatureGrid
            items={[
              { title: "Layered moderation", body: "Automated screening on chat, builds and published creations, with human review on escalation." },
              { title: "Age-banded content", body: "Worlds, missions and social features scoped to a child's declared age band." },
              { title: "Minimal data", body: "We aim to collect only what the experience requires, and to keep it out of ad targeting." },
              { title: "No gambling mechanics", body: "No loot boxes, spins, or randomised paid rewards anywhere in the universe." },
              { title: "No pay-to-win", body: "Power and progress come from mastery. Purchases stay cosmetic and optional." },
              { title: "Reportable everything", body: "Any player, message or creation can be reported in two taps from inside the game." },
            ]}
          />
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Nova World is a concept build in active development. Specific certifications and legal
            compliance details will be published as the platform reaches launch.
          </p>
        </Container>
      </Section>

      <PortalCta />
    </>
  );
}
