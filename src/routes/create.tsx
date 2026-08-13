import { createFileRoute } from "@tanstack/react-router";
import { Container, Eyebrow, Section, SectionTitle } from "@/components/nova/Section";
import { FeatureGrid, PageHero } from "@/components/nova/PageShell";
import { NovaButton } from "@/components/nova/NovaButton";
import { PortalCta } from "@/components/nova/HomeSections";
import builder from "@/assets/world-builder.jpg";

const title = "Creator Studio — NOVA WORLD";
const description =
  "Children build worlds, robots, quests and AI characters with the same tools Nova World is made from, then publish safely.";

export const Route = createFileRoute("/create")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: CreatePage,
});

function CreatePage() {
  return (
    <>
      <PageHero
        eyebrow="Creator Universe"
        title={
          <>
            Build the worlds <span className="text-aurora">everyone plays</span>
          </>
        }
        lead="Nova World's creator layer hands children real design power: terrain, physics, logic, characters and full learning missions — reviewed before release, credited when it ships."
        image={builder}
      >
        <NovaButton to="/signup">Start creating</NovaButton>
      </PageHero>

      <Section className="bg-void pt-4">
        <Container>
          <Eyebrow>The toolkit</Eyebrow>
          <SectionTitle className="mb-12">Everything a young studio needs</SectionTitle>
          <FeatureGrid
            items={[
              {
                title: "World Builder",
                body: "Sculpt terrain, snap structures, wire physics props and place logic gates that actually compute.",
                meta: "Engineering · Geometry",
              },
              {
                title: "NPC & AI Forge",
                body: "Design characters with goals, dialogue trees and teaching behaviour driven by simple rule blocks.",
                meta: "AI concepts · Writing",
              },
              {
                title: "Quest Scripter",
                body: "Chain objectives, rewards, timers and skill checks into a mission other players can complete.",
                meta: "Logic · Systems design",
              },
              {
                title: "Robot Workshop",
                body: "Assemble drones and rovers, program routines, then test them in a live sandbox arena.",
                meta: "Robotics · Automation",
              },
              {
                title: "Story Studio",
                body: "Cinematic camera paths, dialogue and scene lighting for narrative-driven experiences.",
                meta: "Storytelling · Composition",
              },
              {
                title: "Safe Publishing",
                body: "AI screening plus human review before any creation reaches other players. Creators keep credit.",
                meta: "Moderated · Reversible",
              },
            ]}
          />
        </Container>
      </Section>

      <PortalCta />
    </>
  );
}
