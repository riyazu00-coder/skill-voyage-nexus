import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NovaButton } from "./NovaButton";
import { cn } from "@/lib/utils";

const links = [
  { to: "/worlds", label: "Worlds" },
  { to: "/create", label: "Create" },
  { to: "/learn", label: "Learn" },
  { to: "/parents", label: "Parents" },
  { to: "/educators", label: "Educators" },
  { to: "/safety", label: "Safety" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center gap-6 rounded-full px-4 py-2.5 transition-all duration-500 md:px-6",
          scrolled ? "glass-strong" : "glass",
        )}
      >
        <Logo />

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="rounded-full px-3.5 py-2 font-display text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                activeProps={{ className: "text-cyan bg-secondary/50" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Link
            to="/login"
            className="hidden rounded-full px-4 py-2 font-display text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Sign In
          </Link>
          <NovaButton to="/signup" className="px-5 py-2.5 text-[0.65rem]">
            Play Now
          </NovaButton>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-full border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-strong mx-auto mt-2 max-w-7xl rounded-3xl p-3 lg:hidden">
          <ul className="grid gap-1">
            {[...links, { to: "/about", label: "About" }, { to: "/login", label: "Sign In" }].map(
              (l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-display text-xs tracking-[0.2em] uppercase text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
