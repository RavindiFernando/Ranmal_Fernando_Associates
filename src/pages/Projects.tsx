import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { MapPin, Eye, ArrowLeft, ArrowRight, LayoutGrid, Rows3 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { tiltHandlers, useInView } from "@/lib/motion";
import project1 from "@/assets/project1.jpeg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";
import project4 from "@/assets/project4.webp";
import project5 from "@/assets/project5.jpg";
import project6 from "@/assets/project6.jpg";
import project7 from "@/assets/project7.jpg";
import project8 from "@/assets/project8.jpg";
import project9 from "@/assets/project9.png";

type Sector = "Hospitality" | "Industrial" | "Residential" | "Commercial" | "Infrastructure";

type Project = {
  id: number;
  title: string;
  location: string;
  year: string;
  sector: Sector;
  description: string;
  image: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Maalu Maalu Resort & Spa",
    location: "Passekudah Bay, Sri Lanka",
    year: "2011",
    sector: "Hospitality",
    description: "An eco-friendly resort offering Ayurvedic spa treatments, an infinity pool, and spacious rooms with private balconies.",
    image: project1,
  },
  {
    id: 2,
    title: "Hotel Rajarata",
    location: "Anuradhapura, Sri Lanka",
    year: "Not specified",
    sector: "Hospitality",
    description: "A 4-story hotel overlooking a reservoir, providing comfortable accommodations and amenities for travelers.",
    image: project2,
  },
  {
    id: 3,
    title: "Sugar Factory Ethimale",
    location: "Ethimale, Monaragala, Sri Lanka",
    year: "2024",
    sector: "Industrial",
    description: "A state-of-the-art sugar processing facility operating with mechanical farming methods and sustainable energy practices.",
    image: project3,
  },
  {
    id: 4,
    title: "Kings Garden Residencies",
    location: "Colombo 5, Sri Lanka",
    year: "2020",
    sector: "Residential",
    description: "A residential development offering spacious two and three-bedroom apartments with modern amenities.",
    image: project4,
  },
  {
    id: 5,
    title: "The Blackpool Resort & Spa",
    location: "Nuwara Eliya, Sri Lanka",
    year: "Not specified",
    sector: "Hospitality",
    description: "A 4-star hotel offering luxury accommodations with a garden, library, outdoor pool, and international cuisine.",
    image: project5,
  },
  {
    id: 6,
    title: "SWP Eco Lodge",
    location: "Kandy, Sri Lanka",
    year: "2018",
    sector: "Hospitality",
    description: "An environmentally conscious eco-lodge in Kandy offering sustainable accommodations and a serene natural setting for guests.",
    image: project6,
  },
  {
    id: 7,
    title: "Tea Storage Building - Anverally and Sons",
    location: "Hendala, Wattala, Sri Lanka",
    year: "Not specified",
    sector: "Industrial",
    description: "A facility designed for the storage of Ceylon tea, supporting the operations of a historic tea company.",
    image: project7,
  },
  {
    id: 8,
    title: "Manjari",
    location: "Nugegoda, Sri Lanka",
    year: "Not specified",
    sector: "Commercial",
    description: "A retail destination offering a wide range of products under one roof, including household items, kitchenware, and clothing.",
    image: project8,
  },
  {
    id: 9,
    title: "Ampara Bus Stand",
    location: "Ampara, Sri Lanka",
    year: "Not specified",
    sector: "Infrastructure",
    description: "A transportation infrastructure project involving the design and development of a bus stand in Ampara.",
    image: project9,
  },
];

const FILTERS = ["All", "Hospitality", "Industrial", "Residential", "Commercial", "Infrastructure"] as const;
type Filter = (typeof FILTERS)[number];

const hasYear = (p: Project) => /^\d{4}$/.test(p.year);
const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* List view: rows with an image preview that floats after the cursor  */
/* ------------------------------------------------------------------ */
const ProjectList = ({ items, onOpen }: { items: Project[]; onOpen: (id: number) => void }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  const loop = () => {
    const t = target.current;
    const c = pos.current;
    const dx = t.x - c.x;
    c.x += dx * 0.14;
    c.y += (t.y - c.y) * 0.14;
    const tilt = Math.max(-10, Math.min(10, dx * 0.06));
    if (previewRef.current) {
      previewRef.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
    }
    frame.current = requestAnimationFrame(loop);
  };

  const setTarget = (e: React.PointerEvent) => {
    const r = wrapRef.current!.getBoundingClientRect();
    target.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <div
      ref={wrapRef}
      className="relative border-t border-primary/10"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        setTarget(e);
        pos.current = { ...target.current };
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(loop);
      }}
      onPointerMove={setTarget}
      onPointerLeave={() => {
        setHovered(null);
        cancelAnimationFrame(frame.current);
      }}
    >
      {/* floating preview (desktop) */}
      <div ref={previewRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block">
        <div
          className={`relative w-72 lg:w-80 aspect-[4/3] rounded-xl overflow-hidden shadow-2xl shadow-black/30 transition-all duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] ${
            hovered !== null ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        >
          {items.map((p, i) => (
            <img
              key={p.id}
              src={p.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-[clip-path] duration-700 [transition-timing-function:cubic-bezier(0.77,0,0.18,1)] ${
                hovered === i ? "z-10 [clip-path:inset(0)]" : "[clip-path:inset(100%_0_0_0)]"
              }`}
            />
          ))}
        </div>
      </div>

      {items.map((p, i) => (
        <button
          key={p.id}
          onClick={() => onOpen(p.id)}
          onPointerEnter={() => setHovered(i)}
          onFocus={() => setHovered(i)}
          className="card-in group relative w-full text-left grid grid-cols-[auto_minmax(0,1fr)_auto] md:grid-cols-[48px_minmax(0,1.5fr)_minmax(0,1fr)_130px_60px_auto] items-center gap-4 md:gap-6 py-5 md:py-7 px-1 md:px-4 border-b border-primary/10 overflow-hidden outline-none focus-visible:bg-primary2/40"
          style={{ ["--delay" as string]: `${i * 70}ms` }}
        >
          <span className="absolute inset-0 bg-primary2/60 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]" />

          <img src={p.image} alt="" className="relative md:hidden h-14 w-14 rounded-lg object-cover" />
          <span className="relative hidden md:block font-mono text-xs text-primary/40">{pad(i + 1)}</span>

          <span className="relative min-w-0">
            <span className="block font-display uppercase font-bold text-base sm:text-xl md:text-2xl lg:text-3xl text-primary leading-tight transition-transform duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] md:group-hover:translate-x-3">
              {p.title}
            </span>
            <span className="md:hidden mt-1 block text-xs text-muted-foreground truncate">{p.location}</span>
          </span>

          <span className="relative hidden md:block text-sm text-muted-foreground truncate">{p.location}</span>
          <span className="relative hidden md:block">
            <span className="inline-block rounded-full border border-primary/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-primary/70">
              {p.sector}
            </span>
          </span>
          <span className="relative hidden md:block font-mono text-sm text-primary/60 tabular-nums">
            {hasYear(p) ? p.year : "—"}
          </span>

          <span className="relative h-10 w-10 rounded-full border border-primary/15 text-primary flex items-center justify-center transition-all duration-500 group-hover:bg-primary group-hover:border-primary group-hover:text-primary2 group-hover:-rotate-45">
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      ))}
    </div>
  );
};

/* ------------------------------------------------------------------ */

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [sectionRef, inView] = useInView<HTMLElement>();

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.sector === filter)),
    [filter]
  );

  // Grid view: gently cycle a highlighted card.
  useEffect(() => {
    const interval = setInterval(() => setSpotlightIndex((prev) => prev + 1), 2600);
    return () => clearInterval(interval);
  }, []);
  const spot = spotlightIndex % visible.length;

  // Sliding pill under the active filter.
  const filterRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const measure = () => {
      const el = filterRefs.current[FILTERS.indexOf(filter)];
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [filter]);

  // Modal with previous / next.
  const selectedIdx = visible.findIndex((p) => p.id === selectedId);
  const selected = selectedIdx >= 0 ? visible[selectedIdx] : null;
  const step = (d: number) => {
    if (selectedIdx < 0) return;
    setSelectedId(visible[(selectedIdx + d + visible.length) % visible.length].id);
  };

  useEffect(() => {
    if (selectedIdx < 0) return;
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) setSelectedId(visible[(selectedIdx + d + visible.length) % visible.length].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIdx, visible]);

  const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.sector === f).length);

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="Our Portfolio"
        title="Our Projects"
        description="Explore our portfolio of successful engineering projects that demonstrate our commitment to innovation, quality, and sustainable development."
        image="/images/projects-bg.jpg"
      />

      <section ref={sectionRef} data-inview={inView} className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          {/* Header + view toggle */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-10">
            <div>
              <span className={`inline-block transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <Eyebrow>Portfolio</Eyebrow>
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
                <SplitText text="Selected Work" play={inView} delay={100} />
                <sup className="ml-2 align-super font-mono text-base md:text-lg font-normal text-primary/40">({pad(visible.length)})</sup>
              </h2>
            </div>

            <div className="relative inline-flex self-start md:self-auto rounded-full bg-primary2/60 p-1" role="group" aria-label="View">
              <span
                aria-hidden="true"
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-primary transition-transform duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] ${
                  view === "list" ? "translate-x-full" : "translate-x-0"
                }`}
              />
              {(["grid", "list"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  className={`relative z-10 flex w-24 items-center justify-center gap-2 rounded-full py-2 text-sm font-medium capitalize transition-colors duration-300 ${
                    view === v ? "text-primary2" : "text-primary/70 hover:text-primary"
                  }`}
                >
                  {v === "grid" ? <LayoutGrid className="h-4 w-4" /> : <Rows3 className="h-4 w-4" />}
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Sector filters */}
          <div className="-mx-4 px-4 overflow-x-auto mb-10 md:mb-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="relative inline-flex gap-1 rounded-full border border-primary/10 p-1">
              <span
                aria-hidden="true"
                className="absolute top-1 bottom-1 rounded-full bg-primary transition-all duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]"
                style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
              />
              {FILTERS.map((f, i) => (
                <button
                  key={f}
                  ref={(el) => {
                    filterRefs.current[i] = el;
                  }}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`relative whitespace-nowrap rounded-full px-4 md:px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                    filter === f ? "text-primary2" : "text-primary/70 hover:text-primary"
                  }`}
                >
                  {f}
                  <sup className="ml-1 font-mono text-[10px] opacity-60">{count(f)}</sup>
                </button>
              ))}
            </div>
          </div>

          {/* Re-keyed so cards replay their entrance on every filter / view change */}
          <div key={`${filter}-${view}`}>
            {view === "list" ? (
              <ProjectList items={visible} onOpen={setSelectedId} />
            ) : (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-5 [column-fill:_balance]">
                {visible.map((project, index) => {
                  const isSpotlit = spot === index;
                  return (
                    <div
                      key={project.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${project.title}`}
                      onClick={() => setSelectedId(project.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(project.id);
                        }
                      }}
                      {...tiltHandlers(5)}
                      className="card-in group mb-4 md:mb-5 break-inside-avoid cursor-pointer outline-none"
                      style={{ ["--delay" as string]: `${index * 90}ms` }}
                    >
                      <div className="tilt relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/30 group-focus-visible:ring-4 group-focus-visible:ring-primary/40 transition-shadow duration-500">
                        <img
                          src={project.image}
                          alt={project.title}
                          className={`block w-full h-auto object-cover transition-transform [transition-duration:2000ms] [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] group-hover:scale-110 ${
                            isSpotlit ? "scale-105" : "scale-100"
                          }`}
                        />
                        <div
                          className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/95 ${
                            isSpotlit ? "from-black/95" : ""
                          }`}
                        />
                        <div className="tilt-spot" />

                        <div className="absolute top-3 left-3 right-3 md:top-4 md:left-4 md:right-4 flex items-start justify-between gap-2">
                          <span className="font-mono text-[11px] text-white/85 rounded-full bg-black/25 backdrop-blur-md px-3 py-1 border border-white/15">
                            {pad(index + 1)} · {project.sector}
                          </span>
                          <span
                            className={`h-9 w-9 md:h-10 md:w-10 shrink-0 rounded-full bg-primary2 text-primary flex items-center justify-center transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 ${
                              isSpotlit ? "opacity-100 scale-100" : "opacity-0 scale-50"
                            }`}
                          >
                            <Eye className="h-4 w-4 md:h-5 md:w-5" />
                          </span>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 text-white">
                          <h3 className="text-base md:text-xl font-bold leading-snug">
                            <span className="link-draw pb-0.5">{project.title}</span>
                          </h3>
                          <div className="flex items-center gap-1 text-xs md:text-sm text-white/80 mt-1">
                            <MapPin className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0" />
                            <span className="line-clamp-1">{project.location}</span>
                          </div>
                          <p
                            className={`text-xs md:text-sm text-white/80 leading-relaxed mt-2 overflow-hidden transition-all duration-500 line-clamp-2 group-hover:max-h-20 group-hover:opacity-100 ${
                              isSpotlit ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
                            }`}
                          >
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Project detail modal */}
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelectedId(null)}>
        <DialogContent className="max-w-3xl p-0 gap-0 overflow-hidden rounded-2xl border-0 [&>button:last-child]:text-white [&>button:last-child]:opacity-90 [&>button:last-child]:z-20">
          {selected && (
            <>
              <div className="relative h-72 md:h-[26rem] overflow-hidden bg-surface-dark">
                <img
                  key={selected.id}
                  src={selected.image}
                  alt={selected.title}
                  className="absolute inset-0 w-full h-full object-cover animate-modal-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30" />

                <div className="absolute top-4 left-4 flex gap-2 font-mono text-[11px] text-white/85">
                  <span className="rounded-full bg-black/30 backdrop-blur-md px-3 py-1 border border-white/15">
                    {pad(selectedIdx + 1)} / {pad(visible.length)}
                  </span>
                  <span className="rounded-full bg-black/30 backdrop-blur-md px-3 py-1 border border-white/15">{selected.sector}</span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-4 text-white">
                  <div key={selected.id} className="animate-fade-in-up min-w-0">
                    <DialogTitle className="font-display uppercase text-2xl md:text-4xl font-bold leading-tight">
                      {selected.title}
                    </DialogTitle>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-white/80">
                      <MapPin className="h-4 w-4 shrink-0" /> {selected.location}
                    </p>
                  </div>
                  {visible.length > 1 && (
                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => step(-1)}
                        aria-label="Previous project"
                        className="h-11 w-11 rounded-full border border-white/25 bg-black/20 backdrop-blur flex items-center justify-center transition-colors hover:bg-primary2 hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary2"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => step(1)}
                        aria-label="Next project"
                        className="h-11 w-11 rounded-full border border-white/25 bg-black/20 backdrop-blur flex items-center justify-center transition-colors hover:bg-primary2 hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary2"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 md:p-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <DialogDescription className="text-muted-foreground leading-relaxed">
                    {selected.description}
                  </DialogDescription>
                  {hasYear(selected) && (
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-primary/50">
                      Year · {selected.year}
                    </p>
                  )}
                </div>
                <Button
                  className="btn-sweep rounded-full px-6 hover:bg-primary hover:text-primary [--sweep:hsl(var(--primary2))] transition-colors duration-500"
                  asChild
                >
                  <Link to="/contact">Discuss a Similar Project</Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Projects;
