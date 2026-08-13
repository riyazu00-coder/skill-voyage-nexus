import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="NOVA WORLD home">
      <span className="relative grid size-9 place-items-center">
        <span
          className="absolute inset-0 rounded-full opacity-70 blur-[6px] transition-opacity group-hover:opacity-100"
          style={{ background: "var(--gradient-aurora)" }}
        />
        <span className="absolute inset-[3px] rounded-full bg-void" />
        <span className="absolute inset-0 rounded-full border border-cyan/50 anim-spin-slow" />
        <span
          className="relative size-2 rounded-full"
          style={{ background: "var(--gold)", boxShadow: "0 0 12px var(--gold)" }}
        />
      </span>
      {!compact && (
        <span className="font-display text-[0.95rem] leading-none tracking-[0.3em] text-foreground">
          NOVA
          <span className="ml-1 text-aurora">WORLD</span>
        </span>
      )}
    </Link>
  );
}
