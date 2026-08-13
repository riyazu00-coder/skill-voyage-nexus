import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "gold";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-display text-xs tracking-[0.2em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<Variant, string> = {
  primary:
    "text-primary-foreground shadow-[0_18px_50px_-20px_var(--primary)] hover:-translate-y-0.5 hover:shadow-[0_26px_60px_-18px_var(--violet)]",
  gold: "text-primary-foreground hover:-translate-y-0.5",
  ghost:
    "glass text-foreground hover:-translate-y-0.5 hover:border-cyan/40 hover:text-cyan",
};

export function NovaButton({
  to,
  children,
  variant = "primary",
  className,
  type,
  onClick,
}: {
  to?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const inner = (
    <>
      {variant !== "ghost" && (
        <span
          aria-hidden
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
          style={{
            background: variant === "gold" ? "var(--gradient-gold)" : "var(--gradient-aurora)",
          }}
        />
      )}
      <span className="relative">{children}</span>
    </>
  );

  const classes = cn(base, variants[variant], className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
