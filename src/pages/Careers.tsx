import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import Reveal from "@/components/motion/Reveal";
import Magnetic from "@/components/motion/Magnetic";
import RotatingBadge from "@/components/motion/RotatingBadge";
import ScrollHighlight from "@/components/motion/ScrollHighlight";
import { useInView } from "@/lib/motion";
import {
  TrendingUp,
  Clock,
  Wallet,
  Users,
  GraduationCap,
  HeartHandshake,
  Mail,
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";

const EMAIL = "ranmalfrnnd@yahoo.com";

const perks = [
  {
    icon: TrendingUp,
    title: "Real Project Experience",
    description:
      "Work on live structural projects from design through to site supervision, building a portfolio that matters.",
  },
  {
    icon: Clock,
    title: "Flexible Work Environment",
    description:
      "We trust our team with their time. Flexible hours and a culture that respects work-life balance.",
  },
  {
    icon: Wallet,
    title: "Competitive Salary",
    description:
      "Compensation that reflects your skill and commitment, reviewed as you grow with us.",
  },
  {
    icon: GraduationCap,
    title: "Mentorship & Growth",
    description:
      "Learn directly from senior engineers with decades of industry experience across diverse sectors.",
  },
  {
    icon: Users,
    title: "Collaborative Team",
    description:
      "A close-knit team of engineers, draftsmen, and site staff who support one another on every project.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Term Stability",
    description:
      "Join a firm with a 19+ year track record and a steady pipeline of diverse, meaningful projects.",
  },
];

const roles = [
  "Structural Engineers",
  "Civil Engineers",
  "Draftsmen (AutoCAD)",
  "Trainee Engineers",
];

const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

// Card colour cycle for the stacking deck.
const tones = [
  "bg-white text-primary border border-primary/10",
  "bg-primary2 text-primary",
  "bg-primary text-primary2",
];

const Careers = () => {
  const [copied, setCopied] = useState(false);
  const [perksRef, perksVisible] = useInView<HTMLDivElement>();
  const [rolesRef, rolesVisible] = useInView<HTMLDivElement>();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="Join Our Team"
        title="Careers at RFA"
        description="Build your career alongside engineers who care about the craft. We're always looking for talented engineers and draftsmen ready to grow with us."
        image="/images/services-bg.webp"
      />

      {/* Why work with us: sticky intro + a deck of cards that stack as you scroll */}
      <section className="relative py-20 md:py-28 bg-blueprint">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div ref={perksRef} className="lg:col-span-5 lg:sticky lg:top-32 self-start">
              <span className={`inline-block transition-all duration-1000 ${perksVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <Eyebrow>01 / Why RFA</Eyebrow>
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
                <SplitText text="Why Work With Us" play={perksVisible} delay={100} />
              </h2>
              <p
                className={`mt-5 text-lg text-muted-foreground max-w-md transition-all duration-1000 delay-300 ${
                  perksVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                We believe great engineering comes from a team that's supported, challenged, and
                rewarded fairly.
              </p>
              <div
                className={`hidden lg:flex mt-10 items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary/50 transition-opacity duration-1000 delay-500 ${
                  perksVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                <span className="h-px w-10 bg-primary/30" />
                {String(perks.length).padStart(2, "0")} reasons
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 md:space-y-6">
              {perks.map((perk, index) => {
                const Icon = perk.icon;
                const tone = tones[index % tones.length];
                const dark = index % tones.length === 2;
                return (
                  <div
                    key={perk.title}
                    className="sticky"
                    style={{ top: `calc(6.5rem + ${index * 1.25}rem)` }}
                  >
                    <Reveal variant="up" delay={60}>
                      <article
                        className={`group relative overflow-hidden rounded-3xl p-7 md:p-9 shadow-xl shadow-primary/10 transition-transform duration-500 hover:-translate-y-1 ${tone}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -right-2 -bottom-8 font-display font-black text-[6rem] md:text-[7rem] leading-none select-none text-transparent ${
                            dark
                              ? "[-webkit-text-stroke:1px_hsl(var(--primary2)/0.25)]"
                              : "[-webkit-text-stroke:1px_hsl(var(--primary)/0.12)]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="relative flex items-start gap-5 md:gap-6">
                          <span
                            className={`h-14 w-14 shrink-0 rounded-2xl flex items-center justify-center transition-transform duration-700 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-[-8deg] group-hover:scale-110 ${
                              dark ? "bg-primary2 text-primary" : "bg-primary text-primary2"
                            }`}
                          >
                            <Icon className="h-6 w-6" />
                          </span>
                          <div className="min-w-0 pr-10">
                            <h3 className="text-xl md:text-2xl font-bold leading-snug">{perk.title}</h3>
                            <p className={`mt-2 text-sm md:text-base leading-relaxed ${dark ? "text-primary2/75" : "text-muted-foreground"}`}>
                              {perk.description}
                            </p>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-16 md:py-20 bg-primary2/40">
        <div className="container mx-auto px-4 grid lg:grid-cols-12 gap-8 lg:gap-16 lg:items-center">
          <div ref={rolesRef} className="lg:col-span-5">
            <span className={`inline-block transition-all duration-1000 ${rolesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <Eyebrow>02 / Roles</Eyebrow>
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
              <SplitText text="We're Looking For" play={rolesVisible} delay={100} />
            </h2>
          </div>

          <div className="lg:col-span-7 border-t border-primary/15">
            {roles.map((role, index) => (
              <Reveal key={role} variant="up" delay={index * 90}>
                <a
                  href={mailto(`Career Application - ${role} - Ranmal Fernando Associates`)}
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 md:gap-6 py-4 md:py-5 px-1 md:px-4 border-b border-primary/15 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-primary origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]" />
                  <span className="relative font-mono text-xs text-primary/40 transition-colors duration-500 group-hover:text-primary2/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="relative font-display uppercase font-bold text-lg sm:text-xl md:text-2xl text-primary leading-tight transition-all duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] group-hover:text-primary2 md:group-hover:translate-x-4">
                    {role}
                  </span>
                  <span className="relative flex items-center gap-3">
                    <span className="hidden md:inline font-mono text-xs uppercase tracking-[0.18em] text-primary2 opacity-0 translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                      Apply
                    </span>
                    <span className="h-10 w-10 md:h-11 md:w-11 rounded-full border border-primary/20 text-primary flex items-center justify-center transition-all duration-500 group-hover:bg-primary2 group-hover:border-primary2 group-hover:-rotate-45">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Apply */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <Reveal variant="clip">
            <div className="relative overflow-hidden rounded-[2rem] bg-surface-dark bg-blueprint-dark text-white px-6 py-12 md:px-14 md:py-16">
              <RotatingBadge
                text="Join Our Team · Join Our Team · "
                className="absolute -top-6 -right-6 md:top-8 md:right-10 h-32 w-32 md:h-36 md:w-36 text-primary2/70"
              >
                <ArrowUpRight className="h-7 w-7 text-primary2" />
              </RotatingBadge>

              <div className="relative max-w-3xl">
                <Eyebrow tone="dark">03 / Apply</Eyebrow>
                <ScrollHighlight
                  className="mt-6 text-xl md:text-2xl font-medium leading-relaxed text-white"
                  text="We're always happy to hear from motivated engineers and draftsmen. Send us your CV and a short note about what you're looking for. We'd love to learn more about you."
                />

                <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                  <Magnetic>
                    <a
                      href={mailto("Career Application - Ranmal Fernando Associates")}
                      className="btn-sweep group inline-flex items-center gap-3 rounded-full bg-primary2 text-primary font-semibold text-lg pl-6 pr-2 py-2 [--sweep:#fff]"
                    >
                      <Mail className="h-5 w-5" />
                      Email Us Your CV
                      <span className="h-10 w-10 rounded-full bg-primary text-primary2 flex items-center justify-center transition-transform duration-500 group-hover:-rotate-45">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </a>
                  </Magnetic>

                  <button
                    onClick={handleCopyEmail}
                    className="group inline-flex items-center gap-3 self-start sm:self-auto rounded-full border border-white/20 pl-5 pr-2 py-2 text-sm font-medium text-white/80 hover:border-primary2 hover:text-primary2 transition-colors duration-300"
                  >
                    {EMAIL}
                    <span
                      className={`h-9 w-9 rounded-full flex items-center justify-center transition-all duration-500 ${
                        copied ? "bg-green-500 text-white rotate-[360deg]" : "bg-white/10"
                      }`}
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </span>
                    <span className="sr-only" aria-live="polite">
                      {copied ? "Email copied" : ""}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;
