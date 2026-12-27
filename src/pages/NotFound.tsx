import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "@/components/motion/SplitText";
import Magnetic from "@/components/motion/Magnetic";
import BlueprintSpotlight, { CornerMarks } from "@/components/motion/BlueprintSpotlight";
import { trackPointer, useIntroDone } from "@/lib/motion";

const NotFound = () => {
  const location = useLocation();
  const introDone = useIntroDone();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div
      onPointerMove={trackPointer}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface-dark bg-blueprint-dark text-white"
    >
      <Navigation />
      <BlueprintSpotlight />
      <CornerMarks />

      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center font-display font-black text-outline leading-none text-[42vw] select-none pointer-events-none animate-float"
      >
        404
      </div>

      <div className="relative z-10 text-center px-6">
        <Eyebrow tone="dark">Error 404 · Off the drawing</Eyebrow>
        <h1 className="mt-6 text-5xl sm:text-7xl font-bold leading-[0.95]">
          <SplitText text="This page" play={introDone} delay={200} />
          <br />
          <SplitText text="wasn't built." play={introDone} delay={360} className="text-primary2" />
        </h1>
        <p className="mt-6 text-white/60 max-w-md mx-auto">
          We couldn't find <span className="font-mono text-primary2/80">{location.pathname}</span>. Let's get you back on solid ground.
        </p>
        <Magnetic className="mt-10">
          <Link
            to="/"
            className="btn-sweep group inline-flex items-center gap-3 rounded-full bg-primary2 text-primary font-medium px-7 py-4 [--sweep:#fff]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
            Return to Home
          </Link>
        </Magnetic>
      </div>
    </div>
  );
};

export default NotFound;
