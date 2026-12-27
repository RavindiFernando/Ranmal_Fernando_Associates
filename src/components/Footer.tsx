import { Link } from "react-router-dom";
import { useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import Magnetic from "@/components/motion/Magnetic";
import RotatingBadge from "@/components/motion/RotatingBadge";
import { useInView } from "@/lib/motion";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];

const Footer = () => {
  const [headRef, isVisible] = useInView<HTMLDivElement>();
  const giantRef = useRef<HTMLDivElement>(null);

  // Light up the giant outlined "RFA" around the cursor.
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = giantRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <footer
      onPointerMove={onPointerMove}
      className="relative bg-surface-dark bg-blueprint-dark text-white overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10">
          <div ref={headRef} className="lg:col-span-7">
            <span className={`inline-block transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <Eyebrow tone="dark">Start a project</Eyebrow>
            </span>
            <h2 className="mt-6 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold leading-[0.95] tracking-tight">
              <span className="block">
                <SplitText text="Let's build" play={isVisible} delay={100} />
              </span>
              <span className="block text-primary2">
                <SplitText text="something lasting." play={isVisible} delay={260} />
              </span>
            </h2>
            <div className={`mt-10 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <Magnetic strength={0.15}>
                <a
                  href="mailto:ranmalfrnnd@yahoo.com"
                  className="group relative inline-flex items-center gap-3 text-lg sm:text-2xl pb-2 hover:text-primary2 transition-colors duration-300"
                >
                  ranmalfrnnd@yahoo.com
                  <span className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-white/20 flex items-center justify-center overflow-hidden transition-colors duration-500 group-hover:border-primary2 group-hover:bg-primary2">
                    <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6 transition-all duration-500 group-hover:text-primary group-hover:rotate-45" />
                  </span>
                  <span className="absolute left-0 right-0 bottom-0 h-px bg-white/20" />
                  <span className="absolute left-0 bottom-0 h-px w-full bg-primary2 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]" />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8 lg:pt-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary2/60 mb-5">
                Navigate
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="group inline-flex items-center text-white/70 hover:text-primary2 transition-colors duration-300"
                    >
                      <span className="h-px w-0 bg-primary2 transition-all duration-500 group-hover:w-4 group-hover:mr-2" />
                      <span className="transition-transform duration-500">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary2/60 mb-5">
                Visit
              </p>
              <address className="space-y-4 text-white/70 leading-relaxed">
                <p>
                  35 1/1, Sunethradevi Rd,
                  <br />
                  Nugegoda, Sri Lanka
                </p>
                <p>
                  <a href="tel:+94112827244" className="hover:text-primary2 transition-colors">
                    +94 11 282 7244
                  </a>
                  <br />
                  <a href="tel:+94777672713" className="hover:text-primary2 transition-colors">
                    +94 77 767 2713
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-24 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Ranmal Fernando Associates. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="group order-first md:order-none self-start md:self-auto"
          >
            <RotatingBadge text="Back to top · Back to top · " className="h-20 w-20 md:h-24 md:w-24 text-primary2/60 group-hover:text-primary2 transition-colors">
              <span className="h-9 w-9 rounded-full bg-primary2 text-primary flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-1">
                <ArrowUp className="h-4 w-4" />
              </span>
            </RotatingBadge>
          </button>
          <p>
            Designed & Developed by{" "}
            <a
              href="https://www.linkedin.com/in/ravindifernando/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-primary2 transition-colors"
            >
              Ravindi Fernando
            </a>
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-0 translate-y-[22%] pointer-events-none select-none font-display font-black text-outline leading-none text-[30vw] text-center"
      >
        RFA
      </div>
      <div
        ref={giantRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-0 translate-y-[22%] pointer-events-none select-none font-display font-black text-spotlight leading-none text-[30vw] text-center"
      >
        RFA
      </div>
    </footer>
  );
};

export default Footer;
