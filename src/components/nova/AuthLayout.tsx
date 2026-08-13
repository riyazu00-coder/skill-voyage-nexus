import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Particles, Starfield } from "./Starfield";
import { NovaButton } from "./NovaButton";
import { Logo } from "./Logo";
import portal from "@/assets/portal-cta.jpg";

export function AuthLayout({
  eyebrow,
  title,
  lead,
  fields,
  submit,
  footer,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  fields: { label: string; type: string; placeholder: string; hint?: string }[];
  submit: string;
  footer: ReactNode;
}) {
  return (
    <div className="relative isolate grain flex min-h-[100svh] items-center overflow-hidden py-28">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img src={portal} alt="" className="size-full object-cover opacity-40 anim-drift" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/70 to-void" />
      </div>
      <Starfield density={60} />
      <Particles count={14} />

      <div className="mx-auto w-full max-w-md px-5">
        <div className="glass-strong rounded-[2rem] p-8 md:p-10">
          <Logo />
          <p className="hud-label mt-8">{eyebrow}</p>
          <h1 className="mt-4 text-3xl leading-tight font-black uppercase">{title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{lead}</p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            {fields.map((f) => (
              <label key={f.label} className="block">
                <span className="text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground">
                  {f.label}
                </span>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  className="mt-2 w-full rounded-2xl border border-input bg-surface/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-cyan/60 focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
                {f.hint && <span className="mt-1.5 block text-[0.7rem] text-muted-foreground">{f.hint}</span>}
              </label>
            ))}
            <NovaButton type="submit" className="mt-2 w-full">
              {submit}
            </NovaButton>
          </form>

          <div className="mt-8 border-t border-border pt-5 text-xs text-muted-foreground">
            {footer}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          <Link to="/safety" className="hover:text-cyan">
            Safety
          </Link>
          <span className="mx-2">·</span>
          <Link to="/parents" className="hover:text-cyan">
            Parents
          </Link>
          <span className="mx-2">·</span>
          <Link to="/" className="hover:text-cyan">
            Back to universe
          </Link>
        </p>
      </div>
    </div>
  );
}
