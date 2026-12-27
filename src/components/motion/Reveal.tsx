import { cn } from "@/lib/utils";
import { useInView } from "@/lib/motion";

type Variant = "up" | "blur" | "clip" | "scale" | "left" | "right";

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
  delay?: number;
}

/** Fades/slides its children in once they scroll into view. */
const Reveal = ({ variant = "up", delay = 0, className, style, children, ...rest }: RevealProps) => {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-variant={variant}
      data-inview={inView}
      className={cn("reveal", className)}
      style={{ ...style, ["--delay" as string]: `${delay}ms` }}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Reveal;
