import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

interface CountUpProps {
  to: number;
  play: boolean;
  duration?: number;
  suffix?: string;
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Eased number counter, formats with thousands separators. */
const CountUp = ({ to, play, duration = 2200, suffix = "" }: CountUpProps) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!play) return;
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(easeOutExpo(t) * to));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [play, to, duration]);

  return (
    <span className="tabular-nums">
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
};

export default CountUp;
