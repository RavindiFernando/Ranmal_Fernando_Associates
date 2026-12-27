import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import Reveal from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import RotatingBadge from "@/components/motion/RotatingBadge";
import ScrollHighlight from "@/components/motion/ScrollHighlight";
import { tiltHandlers, useInView } from "@/lib/motion";
import { Shield, Award, Star, Lightbulb, UserCheck, ArrowUpRight, type LucideIcon } from "lucide-react";
const founderImage = "/images/founder.jpg"; // public/images/founder.jpg

const values: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Ensuring every design and project prioritizes the safety of people and structures.",
  },
  {
    icon: Award,
    title: "Integrity",
    description: "Delivering honest, transparent, and ethical engineering solutions.",
  },
  {
    icon: Star,
    title: "Excellence",
    description: "Commitment to high standards in design, execution, and supervision.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Applying modern techniques and creative solutions to solve structural challenges.",
  },
  {
    icon: UserCheck,
    title: "Client Focus",
    description: "Placing the needs and goals of our clients at the forefront of every project.",
  },
];

const About = () => {
  const [storyRef, storyVisible] = useInView<HTMLElement>();
  const [valuesRef, valuesVisible] = useInView<HTMLElement>();

  const certifications = [
    "ISO 9001:2015 Quality Management",
    "Professional Engineers License",
    "LEED Accredited Professional",
    "Project Management Professional (PMP)",
    "Structural Engineering Certification"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <PageHero
        eyebrow="Since 2007"
        title="About Us"
        description="At Ranmal Fernando Associates, we provide reliable and innovative structural engineering solutions, guiding projects from concept to completion with safety, efficiency, and durability at the core."
        image="/images/about-bg.jpg"
      />

      {/* Story */}
      <section ref={storyRef} className="relative py-20 md:py-28 overflow-hidden">
        <div className="container mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div>
                <span className={`inline-block transition-all duration-1000 ${storyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  <Eyebrow>01 / Who We Are</Eyebrow>
                </span>
                <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
                  <SplitText text="Our Story" play={storyVisible} delay={100} />
                </h2>
              </div>

              <ScrollHighlight
                className="text-xl md:text-2xl text-primary font-medium leading-relaxed"
                text="Founded in February 2007 by Eng. Ranmal Fernando, RFA has grown into a premier structural and civil engineering firm built on a distinguished 17-year engineering career."
              />

              <Reveal delay={100}>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Following roles as a site engineer and project engineer at the State Engineering
                  Corporation, and later as Chief Engineer at Kelsey Developments Pvt Ltd, Eng. Fernando
                  built RFA around structural design, project management, retrofitting of existing
                  buildings, and value engineering.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Over the years, RFA has grown significantly, undertaking numerous high-profile projects
                  and expanding its team of experts. We collaborate closely with clients, architects, MEP
                  engineers, and quantity surveyors to achieve comprehensive project outcomes across
                  commercial buildings, mixed developments, housing schemes, apartments, hospitals,
                  academic buildings, and large-scale factories.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <dl className="grid grid-cols-2 max-w-md divide-x divide-primary/10 border-y border-primary/10">
                  {[
                    { label: "Founded", value: <span className="tabular-nums">2007</span> },
                    { label: "Projects Delivered", value: <CountUp to={3000} suffix="+" play={storyVisible} /> },
                  ].map((stat) => (
                    <div key={stat.label} className="py-5 px-3 sm:px-5 first:pl-0">
                      <dd className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-primary leading-none">
                        {stat.value}
                      </dd>
                      <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary/50">{stat.label}</dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Founder card */}
            <div className="lg:col-span-5">
              <div className="relative max-w-sm mx-auto">
                <div
                  className={`absolute -inset-3 rounded-[2rem] bg-primary2 transition-transform duration-[1.4s] [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] ${
                    storyVisible ? "rotate-[-4deg]" : "rotate-0 scale-90"
                  }`}
                />
                <div {...tiltHandlers(8)} data-inview={storyVisible} className="group relative">
                  <div className="tilt relative overflow-hidden rounded-3xl shadow-2xl shadow-primary/20">
                    <div className="wipe" style={{ ["--delay" as string]: "250ms" }}>
                      <img
                        src={founderImage}
                        alt="Founder - Eng. Ranmal Fernando"
                        className="w-full aspect-[4/5] object-cover transition-transform duration-[1.6s] [transition-timing-function:cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="tilt-spot" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary2/80">Founder</p>
                        <h3 className="mt-1 text-xl font-bold">Eng. Ranmal Fernando</h3>
                        <p className="text-white/75 text-sm">Founder & Principal Engineer</p>
                      </div>
                    </div>
                  </div>
                </div>
                <RotatingBadge
                  text="Principal Engineer · Since 2007 · "
                  className={`absolute -top-10 -right-6 md:-right-10 h-28 w-28 md:h-32 md:w-32 bg-surface-dark text-primary2 rounded-full shadow-xl transition-all duration-1000 delay-700 ${
                    storyVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
                  }`}
                >
                  <ArrowUpRight className="h-6 w-6 text-primary2" />
                </RotatingBadge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-20 bg-primary2/30">
        <div className="container mx-auto px-4">
          <div className={`text-center space-y-4 mb-16 transition-all duration-1000 ${
            valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl font-bold text-primary">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our work and define our commitment to excellence.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`group flex-1 flex flex-col items-center text-center transition-all duration-700 ${
                  valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${300 + index * 120}ms`,
                  marginTop: index % 2 === 1 ? undefined : "0px",
                }}
              >
                <div
                  className="hidden md:block w-full"
                  style={{ height: index % 2 === 1 ? "2.5rem" : "0px" }}
                />
                <div className="relative pt-2">
                  <span className="absolute -top-6 -right-10 text-7xl font-black text-primary/15 select-none z-0 leading-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="relative z-10 h-16 w-16 rounded-2xl bg-white shadow-md flex items-center justify-center mb-5 transition-all duration-500 group-hover:bg-primary group-hover:rotate-6 group-hover:shadow-xl">
                    <value.icon className="h-7 w-7 text-primary transition-colors duration-500 group-hover:text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      {/* <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-4xl font-bold text-primary">Certifications & Accreditations</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our commitment to quality and professional standards is validated by industry certifications.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <Badge key={index} variant="secondary" className="text-sm py-2 px-4">
                {cert}
              </Badge>
            ))}
          </div>
        </div>
      </section> */}

      <Footer />
    </div>
  );
};

export default About;
