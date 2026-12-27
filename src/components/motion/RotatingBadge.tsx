import { cn } from "@/lib/utils";

interface RotatingBadgeProps {
  text: string;
  className?: string;
  children?: React.ReactNode;
}

/** Circular text that slowly spins around a centre mark. */
const RotatingBadge = ({ text, className, children }: RotatingBadgeProps) => {
  const id = `badge-${text.replace(/\W/g, "").slice(0, 12)}`;
  return (
    <div className={cn("relative h-32 w-32 md:h-36 md:w-36", className)} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current font-mono uppercase" style={{ fontSize: 8 }}>
          {/* stretch the text to exactly one lap of the circle */}
          <textPath href={`#${id}`} textLength={2 * Math.PI * 38 - 1} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
};

export default RotatingBadge;
