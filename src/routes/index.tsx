import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/nova/Hero";
import {
  CreatorSection,
  EducatorSection,
  ImmersiveSection,
  LearnLoopSection,
  MentorSection,
  OverviewSection,
  ParentSection,
  PortalCta,
  ProgressionSection,
  SafetySection,
  WorldSelector,
} from "@/components/nova/HomeSections";

const title = "NOVA WORLD — Play the Future. Learn the World.";
const description =
  "A multiplayer learning universe where children explore cinematic worlds, build, create and unlock real skills with an AI mentor at their side.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <OverviewSection />
      <WorldSelector />
      <MentorSection />
      <LearnLoopSection />
      <CreatorSection />
      <ParentSection />
      <EducatorSection />
      <SafetySection />
      <ProgressionSection />
      <ImmersiveSection />
      <PortalCta />
    </>
  );
}
