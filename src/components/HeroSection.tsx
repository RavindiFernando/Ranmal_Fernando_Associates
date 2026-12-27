import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import heroImage from "@/assets/hero-engineering.jpg";
import "swiper/css";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "./HeroSectionSwiper.css";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import Magnetic from "@/components/motion/Magnetic";
import BlueprintSpotlight, { CornerMarks } from "@/components/motion/BlueprintSpotlight";
import { prefersReducedMotion, useIntroDone } from "@/lib/motion";

const slides = [
  { src: heroImage, alt: "Commercial Building Project" },
  { src: "/images/contact-bg.jpg", alt: "Engineering Consultation" },
  { src: "/images/bg.png", alt: "Bridge Engineering Project" },
  { src: "/images/services-bg.webp", alt: "Engineering Services" },
];

const HeroSection = () => {
  const introDone = useIntroDone();
  const [go, setGo] = useState(false);
  const [slide, setSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!introDone) return;
    const t = setTimeout(() => setGo(true), 150);
    return () => clearTimeout(t);
  }, [introDone]);

  // Mouse parallax (background drifts opposite to content) + scroll fade.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let frame = 0;

    const loop = () => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      const scroll = Math.min(window.scrollY, window.innerHeight);
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(${cur.x * -18}px, ${cur.y * -18 + scroll * 0.35}px, 0) scale(1.08)`;
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(${cur.x * 10}px, ${cur.y * 10 + scroll * -0.15}px, 0)`;
        contentRef.current.style.opacity = String(1 - scroll / (window.innerHeight * 0.85));
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      target.x = (e.clientX - r.left) / r.width - 0.5;
      target.y = (e.clientY - r.top) / r.height - 0.5;
      section.style.setProperty("--mx", `${e.clientX - r.left}px`);
      section.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    section.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
    };
  }, []);

  const enter = (delay: number) => ({
    className: `transition-all duration-1000 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] ${
      go ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-surface-dark">
      {/* Full-bleed background slideshow */}
      <div className="absolute inset-0 z-0">
        <div ref={bgRef} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.08)" }}>
          <Swiper
            modules={[Autoplay, Navigation]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
            loopAdditionalSlides={1}
            allowTouchMove={true}
            navigation
            speed={1600}
            watchSlidesProgress={true}
            onSlideChange={(s) => setSlide(s.realIndex)}
            onAutoplayTimeLeft={(_, __, progress) => {
              if (progressRef.current) progressRef.current.style.transform = `scaleX(${1 - progress})`;
            }}
            className="w-full h-full hero-swiper"
          >
            {slides.map((s) => (
              <SwiperSlide key={s.src}>
                <div className="relative w-full h-full overflow-hidden">
                  <img src={s.src} alt={s.alt} className="w-full h-full object-cover animate-contained-zoom" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-transparent to-transparent pointer-events-none z-10" />
        <div className="absolute inset-0 bg-black/40 lg:hidden pointer-events-none z-10" />
      </div>

      <BlueprintSpotlight className="z-10" />
      <CornerMarks className="z-10 hidden md:block" />

      {/* Content */}
      <div className="relative z-20 w-full pt-28 pb-28 pointer-events-none">
        <div ref={contentRef} className="px-6 sm:px-10 lg:pl-16 xl:pl-24 w-full max-w-3xl pointer-events-auto will-change-transform">
          <span {...enter(0)} className={`inline-block ${enter(0).className}`}>
            <Eyebrow tone="dark">Structural Engineering Consultants</Eyebrow>
          </span>

          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.98] text-white">
            <span className="block">
              <SplitText text="Engineering" play={go} delay={100} />
            </span>
            <span className="block text-primary2">
              <SplitText text="Excellence," play={go} delay={220} />
            </span>
            <span className="block">
              <SplitText text="Within Reach." play={go} delay={340} />
            </span>
          </h1>

          <p {...enter(600)} className={`mt-7 text-base sm:text-lg text-white/70 leading-relaxed max-w-md ${enter(600).className}`}>
            Ranmal Fernando Associates delivers trusted structural engineering
            solutions, combining innovation, precision, and expertise to
            build lasting structures.
          </p>

          <div {...enter(750)} className={`mt-9 flex flex-col sm:flex-row gap-4 ${enter(750).className}`}>
            <Magnetic>
              <Button
                size="lg"
                className="btn-sweep group rounded-full bg-primary2 text-primary hover:bg-primary2 text-base px-7 py-6"
                asChild
              >
                <Link to="/services">
                  View Our Services
                  <span className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary2 transition-transform duration-500 group-hover:-rotate-45">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                size="lg"
                variant="outline"
                className="btn-sweep rounded-full border-white/30 text-white hover:text-primary hover:bg-transparent bg-transparent text-base px-7 py-6 transition-colors duration-500 [--sweep:hsl(var(--primary2))]"
                asChild
              >
                <Link to="/contact">Get Consultation</Link>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Bottom bar: scroll cue and slide counter */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 px-6 sm:px-10 lg:pl-16 xl:pl-24 pb-7 flex items-end justify-between pointer-events-none transition-opacity duration-1000 ${
          go ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "1000ms" }}
      >
        <div className="flex items-end gap-5">
          <div className="relative h-14 w-px bg-white/15 overflow-hidden">
            <span className="absolute inset-0 bg-primary2 animate-scroll-cue" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
            Scroll
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-3 mr-[120px] mb-2 font-mono text-xs text-white/60 tabular-nums">
          <span className="text-primary2">{String(slide + 1).padStart(2, "0")}</span>
          <span className="relative h-px w-16 bg-white/20 overflow-hidden">
            <span ref={progressRef} className="absolute inset-0 origin-left bg-primary2" style={{ transform: "scaleX(0)" }} />
          </span>
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
