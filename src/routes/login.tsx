import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/nova/AuthLayout";

const title = "Sign In — NOVA WORLD";
const description = "Return to your worlds, squads and skill progress in Nova World.";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <AuthLayout
      eyebrow="Returning explorer"
      title={<>Welcome back</>}
      lead="Your mentor kept your progress exactly where you left it."
      fields={[
        { label: "Email or username", type: "text", placeholder: "nova.explorer" },
        { label: "Password", type: "password", placeholder: "••••••••" },
      ]}
      submit="Enter Nova World"
      footer={
        <p>
          New here?{" "}
          <Link to="/signup" className="text-cyan hover:underline">
            Create an account
          </Link>
        </p>
      }
    />
  );
}
