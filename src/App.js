import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { ThemeProvider } from "./lib/theme";
import LandingPage from "./pages/LandingPage";
import Portfolio from "./pages/Portfolio";
import ProjectDetail from "./pages/ProjectDetail";
import Videos from "./pages/Videos";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import { LEGACY_SLUG_MAP } from "./data/projects";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const p = location.pathname;
    if (p.startsWith("/admin")) document.title = "Studio Admin | Hirut Habtewold";
    else if (p.startsWith("/portfolio/")) document.title = "Project Study | Hirut Habtewold";
    else if (p === "/portfolio") document.title = "Project Archive | Hirut Habtewold";
    else if (p === "/studio" || p === "/videos") document.title = "3D & Motion Studio | Hirut Habtewold";
    else if (p === "/about") document.title = "About | Hirut Habtewold";
    else if (p === "/contact") document.title = "Contact | Hirut Habtewold";
    else document.title = "Hirut Habtewold | Architecture Portfolio";
  }, [location.pathname]);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/portfolio" element={<Portfolio />} />
          {Object.entries(LEGACY_SLUG_MAP).map(([legacySlug, target]) => (
            <Route
              key={legacySlug}
              path={`/portfolio/${legacySlug}`}
              element={<Navigate to={target} replace />}
            />
          ))}
          <Route path="/portfolio/:slug" element={<ProjectDetail />} />
          <Route path="/studio" element={<Videos />} />
          <Route path="/videos" element={<Navigate to="/studio" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MotionConfig>
    </ThemeProvider>
  );
}
