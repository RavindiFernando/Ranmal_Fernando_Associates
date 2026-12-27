import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";

/** Scrambles random glyphs, then resolves letter by letter into `text`. */
const Scramble = ({ text, play, duration = 1400 }: { text: string; play: boolean; duration?: number }) => {
  const [out, setOut] = useState(text.replace(/\S/g, "·"));

  useEffect(() => {
    if (!play) return;
    if (prefersReducedMotion()) {
      setOut(text);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const settled = Math.floor(t * text.length);
      setOut(
        text
          .split("")
          .map((ch, i) =>
            i < settled || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join("")
      );
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [play, text, duration]);

  return <span aria-label={text}>{out}</span>;
};

export default Scramble;
