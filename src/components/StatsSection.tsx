import { useRef } from "react";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import CountUp from "@/components/motion/CountUp";
import Scramble from "@/components/motion/Scramble";
import RotatingBadge from "@/components/motion/RotatingBadge";
import { useInView, useScrollProgress } from "@/lib/motion";

type Stat = {
  label: string;
  description: string;
  render: (play: boolean) => React.ReactNode;
};

const stats: Stat[] = [
  {
    label: "Years of Excellence",
    description: "Serving the engineering industry with distinction",
    render: (play) => <CountUp to={19} suffix="+" play={play} duration={1800} />,
  },
  {
    label: "Projects Completed",
    description: "Successfully delivered across various sectors",
    render: (play) => <CountUp to={3000} suffix="+" play={play} />,
  },
  {
    label: "On-Time Delivery",
    description: "Meeting deadlines with precision",
    render: (play) => <CountUp to={100} suffix="%" play={play} duration={2000} />,
  },
  {
    label: "Safety Incidents",
    description: "Committed to workplace safety excellence",
    render: (play) => <Scramble text="Zero" play={play} duration={1600} />,
  },
];

const StatsSection = () => {
  const [sectionRef, isVisible] = useInView<HTMLElement>();
  const imgRef = useRef<HTMLImageElement>(null);

  // Image drifts inside its frame as the section scrolls past.
  const frameRef = useScrollProgress<HTMLDivElement>((p) => {
    if (imgRef.current) imgRef.current.style.transform = `translateY(${(p - 0.5) * -60}px) scale(1.15)`;
  });

  return (
    <section ref={sectionRef} className="bg-background relative py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-14 md:mb-20">
          <span
            className={`inline-block transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Eyebrow>01 / Track Record</Eyebrow>
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl lg:text-6xl font-bold text-primary mb-5 md:mb-6">
            <SplitText text="Proven Track Record" play={isVisible} delay={100} />
            <br />
            <SplitText text="of Excellence" play={isVisible} delay={340} className="text-primary/60" />
          </h2>
          <p
            className={`text-lg md:text-xl text-primary/80 max-w-3xl mx-auto leading-relaxed px-4 transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Our achievements speak for themselves. With nearly two decades of experience and thousands of successful projects,
            we continue to set the standard in engineering excellence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 md:gap-16 items-center max-w-7xl mx-auto">
          {/* Left side - Image */}
          <div className="relative w-full max-w-[480px] mx-auto">
            <div
              ref={frameRef}
              data-inview={isVisible}
              className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20"
            >
              <div className="wipe" style={{ ["--delay" as string]: "200ms" }}>
                <img
                  ref={imgRef}
                  src="/images/stats.jpg"
                  alt="Engineering Excellence"
                  className="w-full h-full object-cover will-change-transform"
                  style={{ transform: "scale(1.15)" }}
                />
              </div>
            </div>
            <RotatingBadge
              text="Structural · Engineering · Since 2007 · "
              className={`absolute -bottom-10 -right-4 md:-right-12 text-primary bg-primary2 rounded-full shadow-xl transition-all duration-1000 delay-700 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
              }`}
            >
              <img src="/images/logo.png" alt="" className="h-9 w-auto" />
            </RotatingBadge>
          </div>

          {/* Right side - Stats */}
          <div className="divide-y divide-primary/10 border-y border-primary/10">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`group relative flex items-center gap-5 md:gap-8 py-6 md:py-7 px-2 overflow-hidden transition-all duration-1000 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] ${
                  isVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
                }`}
                style={{ transitionDelay: `${400 + index * 120}ms` }}
              >
                {/* hover fill sweeps up */}
                <span className="absolute inset-0 bg-primary2/60 translate-y-full group-hover:translate-y-0 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]" />

                <span className="relative font-mono text-xs text-primary/40 self-start pt-2">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative flex-shrink-0 w-32 sm:w-48 xl:w-56">
                  <h3 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black text-primary leading-none whitespace-nowrap transition-transform duration-500 group-hover:translate-x-2">
                    {stat.render(isVisible)}
                  </h3>
                </div>

                <div className="relative flex-grow">
                  <h4 className="text-lg md:text-xl font-bold text-primary mb-1">{stat.label}</h4>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{stat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
