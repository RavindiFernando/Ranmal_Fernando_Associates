import { ClipboardList, Compass, Hammer, KeySquare } from "lucide-react";
import { useRef, useState } from "react";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import { useInView, useScrollProgress } from "@/lib/motion";

const steps = [
  {
    icon: Compass,
    title: "Consult",
    description:
      "We start by understanding your site, goals, and constraints through an in-depth consultation.",
  },
  {
    icon: ClipboardList,
    title: "Design",
    description:
      "Our engineers develop precise structural designs, balancing safety, cost, and buildability.",
  },
  {
    icon: Hammer,
    title: "Deliver",
    description:
      "We oversee execution closely, ensuring the design intent is carried through to the finished structure.",
  },
  {
    icon: KeySquare,
    title: "Handover",
    description:
      "A completed, certified structure handed over with full documentation and ongoing support.",
  },
];

const ProcessSection = () => {
  const [headRef, isVisible] = useInView<HTMLDivElement>();
  const [activeStep, setActiveStep] = useState(-1);
  const lineRef = useRef<HTMLDivElement>(null);

  // The connector fills as the steps scroll through the viewport;
  // each step lights up once the line reaches it.
  const gridRef = useScrollProgress<HTMLDivElement>(
    (p) => {
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${p})`;
      const step = Math.floor(p * (steps.length - 1) + 0.02);
      setActiveStep(p <= 0 ? -1 : Math.min(step, steps.length - 1));
    },
    { start: 0.85, end: 0.75 }
  );

  return (
    <section className="relative py-20 md:py-28 bg-primary2 bg-blueprint overflow-hidden">
      {/* giant outlined word drifting behind */}
      <div
        aria-hidden="true"
        className="absolute -top-6 left-0 whitespace-nowrap font-display font-black uppercase text-[18vw] leading-none text-transparent [-webkit-text-stroke:1px_hsl(var(--primary)/0.08)] animate-marquee select-none pointer-events-none"
      >
        Consult · Design · Deliver · Handover · Consult · Design · Deliver · Handover ·
      </div>

      <div className="container mx-auto px-4 relative">
        <div ref={headRef} className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className={`inline-block transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <Eyebrow>03 / How We Work</Eyebrow>
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mt-4">
            <SplitText text="Our Process" play={isVisible} delay={100} />
          </h2>
          <p
            className={`text-base md:text-lg text-muted-foreground mt-4 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            A clear, structured path from first conversation to finished
            structure.
          </p>
        </div>

        <div ref={gridRef} className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* connecting line between first and last step, desktop only */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px border-t border-dashed border-primary/25">
            <div
              ref={lineRef}
              className="absolute -top-px left-0 h-[2px] w-full origin-left bg-primary"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            const reached = activeStep >= index;
            const current = activeStep === index;
            return (
              <div
                key={step.title}
                className="relative flex flex-col items-center text-center group"
              >
                <div
                  className={`relative z-10 h-16 w-16 rounded-full flex items-center justify-center mb-6 transition-all duration-700 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-1 ${
                    reached
                      ? "bg-primary border-2 border-primary scale-110 shadow-xl shadow-primary/30"
                      : "bg-white border-2 border-primary/20 scale-90"
                  }`}
                >
                  {current && (
                    <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
                  )}
                  <Icon
                    className={`relative h-7 w-7 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 ${
                      reached ? "text-primary-foreground" : "text-primary/40"
                    }`}
                  />
                  <span
                    className={`absolute -top-2 -right-2 h-6 w-6 rounded-full font-mono text-[11px] font-bold flex items-center justify-center transition-all duration-500 ${
                      reached
                        ? "bg-primary2 text-primary scale-100 ring-2 ring-primary"
                        : "bg-primary/30 text-primary-foreground scale-90"
                    }`}
                  >
                    {index + 1}
                  </span>
                </div>
                <h3
                  className={`font-display uppercase text-xl md:text-2xl font-bold mb-2 transition-all duration-700 ${
                    reached ? "text-primary translate-y-0" : "text-primary/30 translate-y-2"
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-sm md:text-base leading-relaxed max-w-[230px] transition-all duration-700 ${
                    reached ? "text-muted-foreground opacity-100" : "text-muted-foreground opacity-40"
                  }`}
                >
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
