import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../lib/theme";
import { HHLogoSvg } from "./BrandLogoHH";

const NAV_LINKS = [
  { to: "/portfolio", label: "Work" },
  { to: "/studio", label: "Studio" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const phone = process.env.REACT_APP_CONTACT_PHONE || "+251920938535";
const tel = phone.replace(/[^+\d]/g, "");

export default function SiteShell({ children, sections = null }) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(sections?.[0]?.id || "");
  const [elevationMeters, setElevationMeters] = useState("0.0");
  const [compassHidden, setCompassHidden] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const menuCloseRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setElevationMeters((latest * 24).toFixed(1));
      setCompassHidden(latest > 0.93);
    });
  }, [scrollYProgress]);

  useEffect(() => {
    if (!sections || !sections.length) return undefined;
    const onScroll = () => {
      const mid = window.innerHeight * 0.42;
      let current = sections[0].id;
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) current = sec.id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => menuCloseRef.current?.focus(), 20);
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand-mark" aria-label="Hirut Habtewold Architecture home">
            <span className="brand-monogram" aria-hidden="true">
              <HHLogoSvg className="brand-hh-svg" />
            </span>
            <span className="brand-copy">
              <strong>Hirut Habtewold</strong>
              <span className="brand-sub">Architecture</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? " is-selected" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
            >
              <span className="theme-toggle-icon" aria-hidden="true">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </span>
              <span className="theme-toggle-label">
                {theme === "dark" ? "Light" : "Dark"}
              </span>
            </button>

            <Link to="/contact" className="header-cta">
              <span>Inquire</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="menu-trigger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <motion.div
          className="scroll-progress-bar"
          style={reduceMotion ? undefined : { scaleX: smoothScale }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer-backdrop"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduceMotion ? undefined : { x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mobile-drawer-head">
                <span className="mono-tag">NAVIGATION</span>
                <button
                  ref={menuCloseRef}
                  type="button"
                  className="icon-btn"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="mobile-drawer-links">
                <NavLink to="/" end className="mobile-link">
                  <span className="mono-tag">00</span>
                  <span>Overview</span>
                </NavLink>
                {NAV_LINKS.map((item, idx) => (
                  <NavLink key={item.to} to={item.to} className="mobile-link">
                    <span className="mono-tag">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
              <div className="mobile-drawer-foot">
                <p className="mono-tag">DIRECT LINE</p>
                <a href={`tel:${tel}`} className="mobile-phone">
                  <span>{phone}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {sections && sections.length > 0 && (
        <aside
          className={`elevation-compass${compassHidden ? " is-hidden" : ""}`}
          aria-label="Page elevation navigation"
          aria-hidden={compassHidden || undefined}
        >
          <span className="mono-tag elevation-readout">EL +{elevationMeters}m</span>
          <div className="elevation-ticks">
            {sections.map((sec, idx) => {
              const isCurrent = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`elevation-tick${isCurrent ? " is-selected" : ""}`}
                  aria-label={`Jump to ${sec.label}`}
                  aria-current={isCurrent ? "location" : undefined}
                >
                  <span className="elevation-label">{sec.label}</span>
                  <span className="elevation-bar" aria-hidden="true" />
                  <span className="elevation-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </a>
              );
            })}
          </div>
        </aside>
      )}

      <main id="main-content" className="site-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <Link to="/" className="brand-mark brand-mark-inverse">
                <span className="brand-monogram" aria-hidden="true">
                  <HHLogoSvg className="brand-hh-svg" />
                </span>
                <span className="brand-copy">
                  <strong>Hirut Habtewold</strong>
                  <span className="brand-sub">Architecture</span>
                </span>
              </Link>
              <p className="footer-statement">
                Residential, sacred, interior, and public-realm architecture shaped around light,
                proportion, and daily life.
              </p>
            </div>

            <div className="footer-col">
              <p className="mono-tag footer-heading">Pages</p>
              <ul className="footer-list">
                <li><Link to="/">Overview</Link></li>
                <li><Link to="/portfolio">Project Archive</Link></li>
                <li><Link to="/studio">3D &amp; Motion Studio</Link></li>
                <li><Link to="/about">About &amp; Approach</Link></li>
                <li><Link to="/contact">Start a Project</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <p className="mono-tag footer-heading">Selected Typologies</p>
              <ul className="footer-list">
                <li><Link to="/portfolio/g-plus-2-apartment">G+2 Modern Residence</Link></li>
                <li><Link to="/portfolio/g-plus-4-condominium">G+4 Mixed-Use &amp; Hotel</Link></li>
                <li><Link to="/portfolio/church-design">Orthodox Church Design</Link></li>
                <li><Link to="/portfolio/lounge-interior">Hospitality Interiors</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <p className="mono-tag footer-heading">Contact</p>
              <a href={`tel:${tel}`} className="footer-phone">
                <span>{phone}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <p className="footer-note">Available for residential, commercial, and interior commissions.</p>
              <Link to="/admin/login" className="footer-admin-link">
                Studio admin
              </Link>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="mono-tag">Copyright {new Date().getFullYear()} Hirut Habtewold</span>
            <span className="mono-tag">
              Theme: {theme === "dark" ? "Basalt Dark" : "Limestone Light"}
            </span>
            <a href="#main-content" className="footer-top-link">
              Back to top
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
