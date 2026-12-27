import { useEffect, useState } from "react";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import BlueprintSpotlight, { CornerMarks } from "@/components/motion/BlueprintSpotlight";
import { trackPointer, useIntroDone, useScrollProgress } from "@/lib/motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

const PageHero = ({ eyebrow, title, description, image }: PageHeroProps) => {
  const introDone = useIntroDone();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!introDone) return;
    // wait for the route curtain to start lifting
    const timer = setTimeout(() => setIsVisible(true), 450);
    return () => clearTimeout(timer);
  }, [introDone]);

  // Parallax: image sinks slower than the page, content fades out.
  const sectionRef = useScrollProgress<HTMLElement>(
    (p, el) => {
      el.style.setProperty("--hero-p", String(p));
    },
    { start: 0, end: 0 }
  );

  const enter = (delay: number) => ({
    className: `transition-all duration-1000 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] ${
      isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section
      ref={sectionRef}
      onPointerMove={trackPointer}
      className="relative min-h-[75vh] flex items-center overflow-hidden bg-surface-dark"
    >
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: "translateY(calc(var(--hero-p, 0) * 30%))" }}
      >
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2.4s] [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] ${
            isVisible ? "scale-100" : "scale-125"
          }`}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-black/40 lg:hidden pointer-events-none" />

      <BlueprintSpotlight />
      <CornerMarks className="hidden md:block" />

      <div
        className="relative z-10 w-full px-6 sm:px-10 lg:pl-16 xl:pl-24 pt-28 pb-20"
        style={{
          opacity: "calc(1 - var(--hero-p, 0) * 1.6)",
          transform: "translateY(calc(var(--hero-p, 0) * -80px))",
        }}
      >
        <div className="max-w-2xl">
          <span {...enter(0)} className={`inline-block ${enter(0).className}`}>
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          </span>

          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.98] text-white">
            <SplitText text={title} play={isVisible} delay={120} stagger={110} />
          </h1>

          <p {...enter(450)} className={`mt-7 text-base sm:text-lg text-white/75 leading-relaxed max-w-md ${enter(450).className}`}>
            {description}
          </p>
        </div>
      </div>

      {/* scroll cue */}
      <div
        className={`absolute bottom-7 left-6 sm:left-10 lg:left-16 xl:left-24 z-10 flex items-end gap-4 transition-opacity duration-1000 delay-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="relative h-12 w-px bg-white/15 overflow-hidden">
          <span className="absolute inset-0 bg-primary2 animate-scroll-cue" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">Scroll</span>
      </div>
    </section>
  );
};

export default PageHero;
