/** Suspense fallback while a page chunk loads; the route curtain sits above it. */
const Loader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark">
    <span className="h-12 w-12 rounded-full bg-primary2 flex items-center justify-center animate-pulse">
      <img src="/images/logo.png" alt="" className="h-7 w-auto" />
    </span>
  </div>
);

export default Loader;
