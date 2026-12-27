import { useEffect, useState } from "react";
import { markIntroDone, prefersReducedMotion } from "@/lib/motion";

const COUNT_MS = 1600;
const EXIT_MS = 1000;

/**
 * First-visit intro: a drafting-sheet overlay that counts to 100,
 * then wipes upward to reveal the page.
 */
const Intro = () => {
  const [phase, setPhase] = useState<"count" | "exit" | "done">(() =>
    prefersReducedMotion() ? "done" : "count"
  );
  const [n, setN] = useState(0);

  useEffect(() => {
    if (phase === "done") {
      markIntroDone();
      return;
    }
    if (phase !== "count") return;

    const root = document.documentElement;
    root.style.overflow = "hidden";
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      setN(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        root.style.overflow = "";
        setPhase("exit");
        markIntroDone();
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      root.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "exit") return;
    const t = setTimeout(() => setPhase("done"), EXIT_MS);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className="intro fixed inset-0 z-[10003] bg-surface-dark bg-blueprint-dark text-primary2 overflow-hidden"
      data-phase={phase}
    >
      {/* drafting cross-hairs */}
      <span className="intro-line-h" />
      <span className="intro-line-v" />

      <div className="relative h-full flex flex-col items-center justify-center gap-6 px-6">
        <div className="flex items-center gap-2 overflow-hidden">
          {"RFA".split("").map((ch, i) => (
            <span
              key={ch}
              className="intro-letter font-display font-black text-[22vw] sm:text-[16vw] lg:text-[12rem] leading-[0.85]"
              style={{ animationDelay: `${120 + i * 110}ms` }}
            >
              {ch}
            </span>
          ))}
        </div>
        <p className="intro-sub font-mono text-[11px] sm:text-xs uppercase tracking-[0.3em] text-primary2/60 text-center">
          Ranmal Fernando Associates · Structural Engineers
        </p>
      </div>

      <div className="absolute inset-x-6 sm:inset-x-10 bottom-8 flex items-end justify-between font-mono text-primary2/60 text-xs uppercase tracking-[0.2em]">
        <span>Est. 2007</span>
        <span className="font-display font-black text-5xl sm:text-7xl text-primary2 tabular-nums tracking-normal leading-none">
          {String(n).padStart(3, "0")}
        </span>
      </div>
      <div className="absolute left-0 bottom-0 h-[3px] bg-primary2" style={{ width: `${n}%` }} />
    </div>
  );
};

export default Intro;
