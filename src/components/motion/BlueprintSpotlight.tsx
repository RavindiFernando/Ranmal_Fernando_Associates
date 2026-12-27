import { cn } from "@/lib/utils";

/**
 * A blueprint grid that is only visible inside a soft circle around the
 * cursor. The parent sets --mx / --my (see trackPointer in lib/motion).
 */
const BlueprintSpotlight = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn("blueprint-spotlight pointer-events-none absolute inset-0", className)} />
);

/** Registration marks in the four corners, like a technical drawing sheet. */
export const CornerMarks = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn("pointer-events-none absolute inset-5 md:inset-8", className)}>
    <span className="corner-mark left-0 top-0 border-l border-t" />
    <span className="corner-mark right-0 top-0 border-r border-t" />
    <span className="corner-mark bottom-0 left-0 border-b border-l" />
    <span className="corner-mark bottom-0 right-0 border-b border-r" />
  </div>
);

export default BlueprintSpotlight;
