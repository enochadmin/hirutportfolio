import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, MoveRight } from "lucide-react";
import SiteShell from "../components/SiteShell";
import KineticMarquee from "../components/KineticMarquee";
import ArchitecturalModel3D from "../components/ArchitecturalModel3D";
import GalleryModes from "../components/GalleryModes";
import LightboxModal from "../components/LightboxModal";
import WordReveal from "../components/WordReveal";
import useProjects from "../lib/useProjects";
import { GALLERY_STUDIES, PROCESS_STAGES } from "../data/projects";
import { portraitImage } from "../assets/images";

const phone = process.env.REACT_APP_CONTACT_PHONE || "+251920938535";
const tel = phone.replace(/[^+\d]/g, "");

const PAGE_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "work", label: "Selected" },
  { id: "spatial", label: "3D View" },
  { id: "gallery", label: "Galleries" },
  { id: "approach", label: "Approach" },
  { id: "contact", label: "Contact" },
];

function useIsDesktopRail() {
  const [desktop, setDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches
  );
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => setDesktop(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return desktop;
}

function HeroAperture({ project }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 35%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 95, damping: 24, mass: 0.35 });
  const rotateX = useTransform(smooth, [0, 0.55, 1], [18, 0, -4]);
  const scale = useTransform(smooth, [0, 0.55, 1], [0.89, 1, 0.985]);
  const imgY = useTransform(smooth, [0, 1], ["-6%", "6%"]);
  const imgScale = useTransform(smooth, [0, 0.6, 1], [1.14, 1.04, 1.08]);

  return (
    <div ref={ref} className="hero-aperture-wrap">
      <motion.div
        className="hero-aperture-frame"
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                scale,
                transformPerspective: 1600,
                transformOrigin: "50% 60%",
              }
        }
      >
        <motion.img
          src={project.images[0]}
          alt={project.imageCaptions?.[0] || `${project.title} architectural visualization`}
          fetchPriority="high"
          style={reduceMotion ? undefined : { y: imgY, scale: imgScale }}
        />
        <div className="hero-aperture-scrim" aria-hidden="true" />
        <div className="hero-plate-card">
          <div className="hero-plate-meta">
            <span className="mono-tag">{project.code} / FEATURED STUDY</span>
            <strong className="hero-plate-title">{project.title}</strong>
            <span className="hero-plate-sub">{project.scale} / {project.typology}</span>
          </div>
          <Link
            to={`/portfolio/${project.slug}`}
            className="hero-plate-action"
            aria-label={`Open ${project.title} case study`}
          >
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <span className="hero-vertical-axis mono-tag" aria-hidden="true">
          FORM / LIGHT / STRUCTURE / SITE
        </span>
      </motion.div>
    </div>
  );
}

function HorizontalProjectRail({ projects }) {
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktopRail();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.4,
  });

  const maxShiftPct = Math.max(0, (projects.length - 1) * 14.5);
  const x = useTransform(smoothProgress, [0, 1], ["0%", `-${maxShiftPct}%`]);
  const [activeNum, setActiveNum] = useState(1);

  useEffect(() => {
    return scrollYProgress.on("change", (val) => {
      const idx = Math.min(
        projects.length,
        Math.max(1, Math.round(val * (projects.length - 1)) + 1)
      );
      setActiveNum(idx);
    });
  }, [scrollYProgress, projects.length]);

  const usePinnedRail = isDesktop && !reduceMotion;

  return (
    <section
      id="work"
      ref={trackRef}
      className={`exhibition-section${usePinnedRail ? " is-pinned" : ""}`}
      aria-labelledby="work-title"
    >
      <div className={usePinnedRail ? "exhibition-sticky" : "exhibition-flow"}>
        <div className="exhibition-header">
          <div>
            <p className="eyebrow">01 / Selected exhibition</p>
            <h2 id="work-title" className="section-title">
              Built around <em>real life.</em>
            </h2>
          </div>
          <div className="exhibition-header-side">
            <p className="body-copy">
              {usePinnedRail
                ? "Scroll vertically to glide horizontally through six curated studies."
                : "Six curated architectural, interior, and public-realm studies."}
            </p>
            <Link to="/portfolio" className="inline-arrow-link">
              <span>View full archive</span>
              <MoveRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="exhibition-viewport">
          <motion.div
            className="exhibition-track"
            style={usePinnedRail ? { x } : undefined}
          >
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                to={`/portfolio/${project.slug}`}
                className={`exhibit-card${index % 2 === 1 ? " is-offset" : ""}`}
              >
                <div className="exhibit-media">
                  <img
                    src={project.images[0]}
                    alt={`${project.title} architectural render`}
                    loading="lazy"
                  />
                  <span className="exhibit-badge mono-tag">
                    {String(index + 1).padStart(2, "0")} / {project.category}
                  </span>
                  <span className="exhibit-open" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="exhibit-body">
                  <div className="exhibit-meta-row">
                    <span className="mono-tag">{project.code}</span>
                    <span className="mono-tag">{project.scale}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="exhibit-foot">
                    <span className="mono-tag">{project.images.length} plates</span>
                    <span className="exhibit-cta">
                      Open study <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>

        <div className="exhibition-footer">
          <span className="exhibition-counter mono-tag">
            PLATE {String(activeNum).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <div className="exhibition-progress-track" aria-hidden="true">
            <motion.div
              className="exhibition-progress-fill"
              style={usePinnedRail ? { scaleX: smoothProgress } : { scaleX: 1 }}
            />
          </div>
          <Link to="/portfolio" className="btn btn-secondary btn-sm">
            Explore archive
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const projects = useProjects();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const reduceMotion = useReducedMotion();
  const featured = projects[0];

  return (
    <SiteShell sections={PAGE_SECTIONS}>
      {/* Band 1: Full-Bleed Architectural Hero with 3D Aperture Curtain */}
      <section id="overview" className="hero-band" aria-labelledby="hero-title">
        <div className="hero-grid-bg" aria-hidden="true" />

        <div className="hero-topline">
          <span className="mono-tag">
            <Compass size={13} aria-hidden="true" />
            <span>Hirut Habtewold / Independent Architect</span>
          </span>
          <span className="mono-tag hero-topline-mid">
            Residential, Sacred, Interiors, Landscape
          </span>
          <span className="mono-tag">
            {String(projects.length).padStart(2, "0")} Selected Studies
          </span>
        </div>

        <div className="hero-headline-row">
          <motion.div
            className="hero-headline-col"
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">Architectural monograph</p>
            <h1 id="hero-title" className="hero-title">
              Spaces shaped around <em>light</em> and place.
            </h1>
          </motion.div>

          <div className="hero-side-col">
            <div className="hero-wire-cube-wrap" aria-hidden="true">
              <div className={`hero-wire-cube${reduceMotion ? "" : " is-spinning"}`}>
                <span className="cube-face f-front" />
                <span className="cube-face f-back" />
                <span className="cube-face f-right" />
                <span className="cube-face f-left" />
                <span className="cube-face f-top" />
                <span className="cube-face f-bottom" />
              </div>
            </div>
            <p className="hero-lead">
              Designing homes, places of worship, commercial interiors, and public courtyards
              with calm structural clarity and lasting warmth.
            </p>
            <div className="hero-cta-row">
              <a href="#work" className="btn btn-primary">
                <span>Explore work</span>
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <Link to="/studio" className="btn btn-secondary">
                <span>Open 3D studio</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <HeroAperture project={featured} />
      </section>

      {/* Band 2: Dual Counter-Scrolling Kinetic Words */}
      <KineticMarquee />

      {/* Band 3: Pinned Horizontal-Scroll Architectural Exhibition */}
      <HorizontalProjectRail projects={projects} />

      {/* Band 4: Interactive 3D Isometric Architectural Pavilion */}
      <section id="spatial" className="spatial-band" aria-label="Interactive 3D architectural study">
        <div className="section-container">
          <ArchitecturalModel3D />
        </div>
      </section>

      {/* Band 5: Multi-Mode Architectural Galleries (Parallax / 3D Contact Sheet / Spatial Deck) */}
      <section id="gallery" className="gallery-band" aria-labelledby="gallery-title">
        <div className="section-container">
          <div className="section-header-split">
            <div>
              <p className="eyebrow">02 / Architectural galleries</p>
              <h2 id="gallery-title" className="section-title">
                Three ways to read <em>a drawing.</em>
              </h2>
            </div>
            <p className="body-measure">
              Switch between scrolling parallax columns, a tilted 3D contact sheet, and an
              interactive stacked deck. Select any plate to inspect full-screen with keyboard
              navigation.
            </p>
          </div>
          <GalleryModes items={GALLERY_STUDIES} onSelect={setLightboxIndex} />
        </div>
      </section>

      {/* Band 6: Asymmetric Architect Profile, Scroll Word Reveal, and Process Schedule */}
      <section id="approach" className="approach-band" aria-labelledby="approach-title">
        <div className="section-container">
          <div className="approach-grid">
            <div className="approach-portrait-col">
              <figure className="draft-portrait-frame">
                <span className="draft-corner tl" aria-hidden="true" />
                <span className="draft-corner tr" aria-hidden="true" />
                <span className="draft-corner bl" aria-hidden="true" />
                <span className="draft-corner br" aria-hidden="true" />
                <img
                  src={portraitImage}
                  alt="Portrait of architect Hirut Habtewold"
                  loading="lazy"
                />
                <figcaption className="draft-portrait-cap">
                  <strong>Hirut Habtewold</strong>
                  <span className="mono-tag">Architect / Principal</span>
                </figcaption>
              </figure>
              <Link to="/about" className="inline-arrow-link">
                <span>Read full profile</span>
                <MoveRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="approach-content-col">
              <p className="eyebrow">03 / Design approach</p>
              <h2 id="approach-title" className="sr-only">Design approach</h2>
              <WordReveal text="Architecture begins by watching how daylight touches a room, how a threshold slows the street, and how honest materials age around daily life." />

              <div className="process-schedule" role="list" aria-label="Design process stages">
                {PROCESS_STAGES.map((stage) => (
                  <div key={stage.index} className="process-row" role="listitem">
                    <span className="mono-tag process-idx">{stage.index}</span>
                    <div className="process-main">
                      <h3>{stage.title}</h3>
                      <p>{stage.summary}</p>
                    </div>
                    <span className="mono-tag process-out">{stage.deliverable}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 7: Kinetic Transition & Monumental Contact Finale */}
      <KineticMarquee
        topWords={["Observe", "Draft", "Model", "Refine", "Build"]}
        bottomWords={["Residential", "Commercial", "Hospitality", "Sacred", "Landscape"]}
      />

      <section id="contact" className="contact-finale" aria-labelledby="contact-title">
        <div className="section-container contact-finale-inner">
          <div className="contact-finale-head">
            <p className="eyebrow eyebrow-inverse">04 / Start a conversation</p>
            <h2 id="contact-title" className="contact-finale-title">
              Ready to shape your <em>next space?</em>
            </h2>
          </div>

          <div className="contact-finale-actions">
            <p className="contact-finale-lead">
              For residential homes, multi-storey developments, sacred architecture, or interior
              renovations, reach out directly by phone or send a project brief.
            </p>
            <a href={`tel:${tel}`} className="finale-phone-link">
              <span>{phone}</span>
              <ArrowUpRight size={24} aria-hidden="true" />
            </a>
            <div className="finale-btn-row">
              <Link to="/contact" className="btn btn-inverse">
                <span>Send a project brief</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/portfolio" className="btn btn-outline-inverse">
                <span>Browse all projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={GALLERY_STUDIES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </SiteShell>
  );
}
