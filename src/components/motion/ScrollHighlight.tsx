import { prefersReducedMotion, useScrollProgress } from "@/lib/motion";

interface ScrollHighlightProps {
  text: string;
  className?: string;
}

/** Paragraph whose words brighten one by one as it scrolls up the screen. */
const ScrollHighlight = ({ text, className }: ScrollHighlightProps) => {
  const words = text.split(" ");
  const ref = useScrollProgress<HTMLParagraphElement>(
    (p, el) => el.style.setProperty("--p", String(p)),
    { start: 0.85, end: 0.45 }
  );

  if (prefersReducedMotion()) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            opacity: `clamp(0.15, calc(var(--p, 0) * ${words.length} - ${i}), 1)`,
            transition: "opacity 0.25s",
          }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
};

export default ScrollHighlight;
