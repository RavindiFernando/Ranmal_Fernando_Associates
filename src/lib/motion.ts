import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Intro gate: page-level entrance animations wait for the intro.     */
/* ------------------------------------------------------------------ */
let introDone = false;
const introListeners = new Set<() => void>();

export const markIntroDone = () => {
  if (introDone) return;
  introDone = true;
  introListeners.forEach((l) => l());
};

export const useIntroDone = () =>
  useSyncExternalStore(
    (cb) => {
      introListeners.add(cb);
      return () => {
        introListeners.delete(cb);
      };
    },
    () => introDone,
    () => true
  );

/* ------------------------------------------------------------------ */
/* In-view detection                                                   */
/* ------------------------------------------------------------------ */
export function useInView<T extends Element = HTMLDivElement>(
  rootMargin = "0px 0px -10% 0px",
  once = true
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, once]);

  return [ref, inView] as const;
}

/* ------------------------------------------------------------------ */
/* Scroll progress of an element through the viewport (0 → 1).         */
/* Calls back inside rAF so callers can write styles without renders. */
/* ------------------------------------------------------------------ */
export function useScrollProgress<T extends HTMLElement>(
  onProgress: (p: number, el: T) => void,
  { start = 1, end = 0 }: { start?: number; end?: number } = {}
) {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // p = 0 when element top sits at `start` * vh,
      // p = 1 when element bottom reaches `end` * vh.
      const from = vh * start;
      const to = vh * end - rect.height;
      const p = (from - rect.top) / (from - to);
      cb.current(Math.min(1, Math.max(0, p)), el);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [start, end]);

  return ref;
}

/* ------------------------------------------------------------------ */
/* Pointer helpers that write CSS variables (no re-renders).           */
/* ------------------------------------------------------------------ */

/** Sets --mx / --my (px, relative to the element) for spotlight effects. */
export const trackPointer = (e: React.PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** 3D tilt + spotlight. Spread onto any element that has the `tilt` class. */
export const tiltHandlers = (max = 7) => ({
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  },
  onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  },
});
