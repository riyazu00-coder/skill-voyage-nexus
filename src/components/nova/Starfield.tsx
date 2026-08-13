import { useMemo } from "react";

type Props = {
  density?: number;
  className?: string;
};

/** Pure-CSS star + particle layer. Deterministic so SSR and client match. */
export function Starfield({ density = 70, className = "" }: Props) {
  const stars = useMemo(() => {
    let seed = 20260813;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    return Array.from({ length: density }, () => ({
      left: rand() * 100,
      top: rand() * 100,
      size: 0.6 + rand() * 1.8,
      delay: rand() * 8,
      dur: 4 + rand() * 8,
      op: 0.25 + rand() * 0.6,
    }));
  }, [density]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-foreground anim-pulse-glow"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            opacity: s.op,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Particles({ count = 18 }: { count?: number }) {
  const bits = useMemo(() => {
    let seed = 991;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    return Array.from({ length: count }, () => ({
      left: rand() * 100,
      size: 1 + rand() * 2.5,
      delay: rand() * 18,
      dur: 16 + rand() * 18,
    }));
  }, [count]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {bits.map((b, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            background: i % 3 === 0 ? "var(--gold)" : "var(--cyan)",
            boxShadow: "0 0 8px currentColor",
            animation: `nova-particle ${b.dur}s linear ${b.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
