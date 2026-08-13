import { createFileRoute } from "@tanstack/react-router";
import { Container, Eyebrow, Section, SectionTitle } from "@/components/nova/Section";
import { FeatureGrid, PageHero } from "@/components/nova/PageShell";
import { NovaButton } from "@/components/nova/NovaButton";
import { ParentSection, PortalCta, SafetySection } from "@/components/nova/HomeSections";

const title = "Parent Command Center — NOVA WORLD";
const description =
  "See what your child actually learned: skill breakdowns, weekly reports, screen-time limits and social controls in one calm dashboard.";

export const Route = createFileRoute("/parents")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ParentsPage,
});

function ParentsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Parents"
        title={
          <>
            Mission control for <span className="text-aurora">your family</span>
          </>
        }
        lead="Nova World is designed to be worth the time your child spends in it — and to prove it to you every week, in plain language."
      >
        <NovaButton to="/signup">Create a family account</NovaButton>
      </PageHero>

      <ParentSection />

      <Section className="bg-void-scene pt-4">
        <Container>
          <Eyebrow>Controls</Eyebrow>
          <SectionTitle className="mb-12">You set the boundaries</SectionTitle>
          <FeatureGrid
            items={[
              { title: "Time & bedtime", body: "Daily session caps, break reminders and hard cut-off windows per child." },
              { title: "World access", body: "Allow or pause individual worlds and age-band content per profile." },
              { title: "Social settings", body: "Choose safe chat, friends-only, or messaging fully off." },
              { title: "Weekly report", body: "A short digest of time, worlds, skills gained and momentum shifts." },
              { title: "Spending locks", body: "Cosmetic purchases only, always optional, always gated behind you." },
              { title: "Multiple children", body: "Separate profiles, separate rules, one guardian view." },
            ]}
          />
        </Container>
      </Section>

      <SafetySection />
      <PortalCta />
    </>
  );
}
