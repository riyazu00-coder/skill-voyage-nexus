import { createFileRoute } from "@tanstack/react-router";
import { Container, Eyebrow, Section, SectionTitle } from "@/components/nova/Section";
import { FeatureGrid, PageHero } from "@/components/nova/PageShell";
import { NovaButton } from "@/components/nova/NovaButton";
import { EducatorSection, PortalCta } from "@/components/nova/HomeSections";
import explorer from "@/assets/world-explorer.jpg";

const title = "Teacher Mode — NOVA WORLD for Schools";
const description =
  "Private class worlds, quest-based assignments, live skill maps and exportable progress reports for teachers and schools.";

export const Route = createFileRoute("/educators")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: EducatorsPage,
});

function EducatorsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Educators"
        title={
          <>
            Your classroom, <span className="text-aurora">rendered in 3D</span>
          </>
        }
        lead="Teacher Mode turns a lesson plan into a playable expedition. Assign a world, watch the class work it out together, and read the mastery data afterwards."
        image={explorer}
      >
        <NovaButton to="/signup">Request school access</NovaButton>
      </PageHero>

      <EducatorSection />

      <Section className="bg-void pt-4">
        <Container>
          <Eyebrow>Teacher toolkit</Eyebrow>
          <SectionTitle className="mb-12">Built for real classrooms</SectionTitle>
          <FeatureGrid
            items={[
              { title: "Class worlds", body: "Private instances only your students can enter, with chat scoped to the class." },
              { title: "Quest assignments", body: "Filter missions by concept and age, set deadlines, review submitted builds." },
              { title: "Live skill maps", body: "See which concepts the class has mastered and which need another pass." },
              { title: "Group projects", body: "Collaborative builds with per-student contribution visibility." },
              { title: "Curriculum tagging", body: "Missions labelled by subject and concept so they map to your plan." },
              { title: "Exports", body: "Download class and student progress summaries for reporting." },
            ]}
          />
        </Container>
      </Section>

      <PortalCta />
    </>
  );
}
