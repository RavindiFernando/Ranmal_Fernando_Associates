import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/services": "Services",
  "/projects": "Projects",
  "/careers": "Careers",
  "/contact": "Contact",
};

/** On every route change, a dark panel carrying the page name lifts away. */
const RouteCurtain = () => {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [key, setKey] = useState<string | null>(null);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setKey(pathname + Date.now());
  }, [pathname]);

  if (!key) return null;

  return (
    <div key={key} aria-hidden="true" className="route-curtain bg-surface-dark bg-blueprint-dark">
      <span className="route-curtain-label font-display font-semibold uppercase text-primary2 text-5xl sm:text-7xl">
        {LABELS[pathname] ?? "RFA"}
      </span>
    </div>
  );
};

export default RouteCurtain;
