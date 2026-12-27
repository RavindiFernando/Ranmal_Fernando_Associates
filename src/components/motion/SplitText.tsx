import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  play: boolean;
  /** delay before the first word, ms */
  delay?: number;
  /** delay between words, ms */
  stagger?: number;
  className?: string;
}

/** Word-by-word masked rise. Words stay real text for screen readers. */
const SplitText = ({ text, play, delay = 0, stagger = 80, className }: SplitTextProps) => {
  const words = text.split(" ");
  return (
    <span className={cn("split", className)} data-play={play}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="split-word">
            <span
              className="split-word-inner"
              style={{ transitionDelay: `${delay + i * stagger}ms` }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
};

export default SplitText;
