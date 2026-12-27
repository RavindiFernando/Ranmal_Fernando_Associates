import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import project1 from "@/assets/project1.jpeg";
import project3 from "@/assets/project3.jpg";
import project4 from "@/assets/project4.webp";
import project6 from "@/assets/project6.jpg";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import Magnetic from "@/components/motion/Magnetic";
import { tiltHandlers, useInView } from "@/lib/motion";

const featured = [
  {
    title: "Maalu Maalu Resort & Spa",
    location: "Passekudah Bay, Sri Lanka",
    year: "2011",
    image: project1,
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Sugar Factory",
    location: "Siyambalanduwa, Sri Lanka",
    year: "2024",
    image: project3,
    span: "",
  },
  {
    title: "Kings Garden Residencies",
    location: "Colombo 5, Sri Lanka",
    year: "2020",
    image: project4,
    span: "",
  },
  {
    title: "SWP Eco Lodge",
    location: "Kandy, Sri Lanka",
    year: "2018",
    image: project6,
    span: "lg:col-span-2",
  },
];

const FeaturedProjectsSection = () => {
  const [sectionRef, isVisible] = useInView<HTMLElement>();

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-gradient-to-b from-primary2/60 to-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div className="space-y-4">
            <span className={`inline-block transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <Eyebrow>02 / Our Work</Eyebrow>
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary">
              <SplitText text="Featured Projects" play={isVisible} delay={100} />
            </h2>
            <p
              className={`text-base md:text-lg text-muted-foreground max-w-xl transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              A selection of structures we've engineered, from boutique resorts
              to large-scale industrial facilities.
            </p>
          </div>
          <Magnetic className="shrink-0">
            <Link
              to="/projects"
              className="group relative inline-flex items-center gap-3 rounded-full border border-primary/20 pl-6 pr-2 py-2 text-primary font-medium text-base md:text-lg overflow-hidden"
            >
              <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]" />
              <span className="relative transition-colors duration-500 group-hover:text-primary2">View all projects</span>
              <span className="relative h-9 w-9 md:h-10 md:w-10 rounded-full bg-primary text-primary2 flex items-center justify-center transition-all duration-500 group-hover:bg-primary2 group-hover:text-primary group-hover:-rotate-45">
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
              </span>
            </Link>
          </Magnetic>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4 md:gap-6">
          {featured.map((project, index) => (
            <Link
              to="/projects"
              key={project.title}
              data-inview={isVisible}
              {...tiltHandlers(6)}
              className={`group relative min-h-[240px] md:min-h-[280px] ${project.span}`}
              style={{ ["--delay" as string]: `${150 + index * 140}ms` }}
            >
              <div className="tilt absolute inset-0 rounded-2xl overflow-hidden shadow-lg shadow-primary/10 group-hover:shadow-2xl group-hover:shadow-primary/30 transition-shadow duration-500">
                <div className="wipe absolute inset-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-[1.6s] [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent transition-opacity duration-500 group-hover:from-black/90" />
                  <div className="tilt-spot" />

                  <div className="absolute top-4 left-4 right-4 flex items-start justify-between font-mono text-xs text-white/80">
                    <span className="rounded-full bg-black/25 backdrop-blur-md px-3 py-1 border border-white/15">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full bg-black/25 backdrop-blur-md px-3 py-1 border border-white/15">
                      {project.year}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 text-white flex items-end justify-between gap-4">
                    <div className="transition-transform duration-500 group-hover:-translate-y-1">
                      <h3 className="text-lg md:text-2xl font-bold leading-snug">
                        <span className="link-draw pb-0.5">{project.title}</span>
                      </h3>
                      <div className="flex items-center gap-1.5 text-sm text-white/75 mt-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {project.location}
                      </div>
                    </div>
                    <span className="h-11 w-11 shrink-0 rounded-full bg-primary2 text-primary flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjectsSection;
