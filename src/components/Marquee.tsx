import { Plus } from "lucide-react";

const items = [
  "Structural Design",
  "Foundation Engineering",
  "Retrofitting & Strengthening",
  "Site Supervision",
  "Value Engineering",
  "Consultancy & Advisory",
];

const words = ["Precision", "Safety", "Durability", "Integrity", "Innovation", "Since 2007"];

/** Two crossed bands scrolling in opposite directions, like site tape. */
const Marquee = () => {
  return (
    <div className="relative overflow-hidden bg-background py-10 md:py-14" aria-label={items.join(", ")}>
      {/* back band: outlined words, moving right */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg] bg-surface-dark py-3 md:py-4 shadow-xl">
        <div className="flex w-max animate-marquee-reverse" aria-hidden="true">
          {[...words, ...words, ...words, ...words].map((word, i) => (
            <span key={i} className="flex items-center gap-6 md:gap-8 pr-6 md:pr-8 whitespace-nowrap">
              <span className="font-display uppercase font-bold text-xl md:text-2xl text-outline-light">
                {word}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-primary2/50 shrink-0" />
            </span>
          ))}
        </div>
      </div>

      {/* front band: services, moving left */}
      <div className="relative mx-[-5%] -rotate-[1.5deg] bg-primary2 border-y border-primary/10 py-4 md:py-5 shadow-2xl shadow-primary/10">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]" aria-hidden="true">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-5 md:gap-7 pr-5 md:pr-7 whitespace-nowrap">
              <span className="font-display uppercase tracking-wide text-lg md:text-2xl font-semibold text-primary">
                {item}
              </span>
              <Plus className="h-4 w-4 md:h-5 md:w-5 text-primary/40 shrink-0 animate-spin-slow" strokeWidth={1.5} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
