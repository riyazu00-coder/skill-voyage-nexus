import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/nova/AuthLayout";

const title = "Create Account — NOVA WORLD";
const description =
  "Create a Nova World family account, set up a child profile and choose the first world to explore.";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  return (
    <AuthLayout
      eyebrow="New explorer"
      title={
        <>
          Enter the <span className="text-aurora">universe</span>
        </>
      }
      lead="A guardian sets up the account, then each child gets a profile, an AI mentor and their first world."
      fields={[
        { label: "Guardian email", type: "email", placeholder: "you@example.com" },
        { label: "Child display name", type: "text", placeholder: "Nova pilot name", hint: "No real names — this is what other players see." },
        { label: "Child age", type: "number", placeholder: "9" },
        { label: "Password", type: "password", placeholder: "••••••••" },
      ]}
      submit="Open the portal"
      footer={
        <p>
          Already have an account?{" "}
          <Link to="/login" className="text-cyan hover:underline">
            Sign in
          </Link>
        </p>
      }
    />
  );
}
