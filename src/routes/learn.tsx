import { createFileRoute } from "@tanstack/react-router";
import { Container, Eyebrow, Section, SectionTitle } from "@/components/nova/Section";
import { FeatureGrid, PageHero } from "@/components/nova/PageShell";
import {
  LearnLoopSection,
  MentorSection,
  PortalCta,
  ProgressionSection,
} from "@/components/nova/HomeSections";
import ai from "@/assets/world-ai.jpg";

const title = "How Learning Works — NOVA WORLD";
const description =
  "The Nova World learning model: gameplay leads, a real concept blocks progress, the AI mentor explains, and mastery unlocks rank.";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: LearnPage,
});

function LearnPage() {
  return (
    <>
      <PageHero
        eyebrow="Learning Model"
        title={
          <>
            Learning that hides <span className="text-aurora">inside the win</span>
          </>
        }
        lead="Children don't come to Nova World to study. They come to launch rockets, run cities and beat their friends. The curriculum is the obstacle course."
        image={ai}
      />

      <Section className="bg-void pt-4">
        <Container>
          <Eyebrow>What gets built</Eyebrow>
          <SectionTitle className="mb-12">Six capabilities, tracked continuously</SectionTitle>
          <FeatureGrid
            items={[
              { title: "Numeracy", body: "Ratios, measurement, budgets and physics maths inside missions that need them." },
              { title: "Literacy", body: "Mission briefs, story quests and creator writing tools build reading and expression." },
              { title: "Computational thinking", body: "Decomposition, loops, debugging and automation across Code District and the AI Lab." },
              { title: "Science reasoning", body: "Hypothesis, test, observe, adjust — the core mechanic of every physical world." },
              { title: "Creativity", body: "Open-ended building, storytelling and design with real constraints." },
              { title: "Collaboration", body: "Squad missions that require role division, planning and clear communication." },
            ]}
          />
        </Container>
      </Section>

      <LearnLoopSection />
      <MentorSection />
      <ProgressionSection />
      <PortalCta />
    </>
  );
}
