import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center text-white/90">
        <h1 className="text-5xl font-extrabold mb-3 drop-shadow">404</h1>
        <p className="text-lg text-white/70 mb-6">Oops! Page not found</p>
        <a href="/" className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/15">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
