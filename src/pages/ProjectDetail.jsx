import { useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Box, Expand, Grid, Layers, RotateCcw } from "lucide-react";
import SiteShell from "../components/SiteShell";
import LightboxModal from "../components/LightboxModal";
import useProjects from "../lib/useProjects";

const LAYOUT_MODES = [
  { id: "stack", label: "Editorial Stack", icon: Layers },
  { id: "grid", label: "Contact Grid", icon: Grid },
  { id: "reel", label: "3D Reel", icon: Box },
];

export default function ProjectDetail() {
  const { slug } = useParams();
  const projects = useProjects();
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const [galleryMode, setGalleryMode] = useState("stack");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [is3DActive, setIs3DActive] = useState(true);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;

  const plates = useMemo(() => {
    if (!project) return [];
    return (project.images || []).map((src, idx) => ({
      id: `${project.slug}-${idx}`,
      image: src,
      title: `${project.title}, View ${idx + 1}`,
      code: `${project.code}-P${String(idx + 1).padStart(2, "0")}`,
      tag: project.category,
      caption:
        project.imageCaptions?.[idx] ||
        `${project.title}, architectural study plate ${idx + 1}`,
    }));
  }, [project]);

  if (!project) {
    return (
      <SiteShell>
        <section className="section-container empty-state">
          <p className="eyebrow">Archive lookup</p>
          <h1>Project not found.</h1>
          <p>This study may have been moved or renamed.</p>
          <Link to="/portfolio" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to archive</span>
          </Link>
        </section>
      </SiteShell>
    );
  }

  const prevProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const onTiltMove = (event) => {
    if (!is3DActive || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 14, ry: px * 16 });
  };

  const onTiltLeave = () => setTilt({ rx: 0, ry: 0 });

  const onTiltKey = (event) => {
    if (!is3DActive) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setTilt((t) => ({ ...t, ry: Math.max(-18, t.ry - 4) }));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setTilt((t) => ({ ...t, ry: Math.min(18, t.ry + 4) }));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setTilt((t) => ({ ...t, rx: Math.min(16, t.rx + 4) }));
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setTilt((t) => ({ ...t, rx: Math.max(-16, t.rx - 4) }));
    }
  };

  return (
    <SiteShell>
      <article className="detail-page">
        <section className="detail-hero" ref={heroRef}>
          <div className="section-container">
            <Link to="/portfolio" className="back-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to project archive</span>
            </Link>

            <div className="detail-head">
              <div>
                <p className="eyebrow">
                  {project.code} / {project.category}
                </p>
                <h1 className="subpage-title">{project.title}</h1>
              </div>
              <p className="detail-summary">{project.description}</p>
            </div>

            <dl className="detail-specs">
              <div>
                <dt>Typology</dt>
                <dd>{project.typology}</dd>
              </div>
              <div>
                <dt>Scale</dt>
                <dd className="mono-tag">{project.scale}</dd>
              </div>
              <div>
                <dt>Elevation</dt>
                <dd className="mono-tag">{project.elevation}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
              <div>
                <dt>Plates</dt>
                <dd className="mono-tag">{String(plates.length).padStart(2, "0")}</dd>
              </div>
            </dl>

            <div className="detail-stage-controls">
              <button
                type="button"
                aria-pressed={is3DActive}
                className={`pill-btn${is3DActive ? " is-selected" : ""}`}
                onClick={() => {
                  setIs3DActive((v) => !v);
                  setTilt({ rx: 0, ry: 0 });
                }}
              >
                <Box size={14} aria-hidden="true" />
                <span>{is3DActive ? "3D tilt active" : "Flat view"}</span>
              </button>
              <button
                type="button"
                className="pill-btn"
                onClick={() => setTilt({ rx: 0, ry: 0 })}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Center plate</span>
              </button>
              <button
                type="button"
                className="pill-btn"
                onClick={() => setLightboxIndex(0)}
              >
                <Expand size={14} aria-hidden="true" />
                <span>Fullscreen viewer</span>
              </button>
            </div>

            <div
              className="detail-tilt-wrap"
              tabIndex={0}
              role="region"
              aria-label="Interactive 3D elevation preview. Move pointer or use arrow keys to tilt."
              onMouseMove={onTiltMove}
              onMouseLeave={onTiltLeave}
              onKeyDown={onTiltKey}
            >
              <motion.div
                className="detail-tilt-plate"
                style={{
                  transform: `perspective(1600px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
                onClick={() => setLightboxIndex(0)}
              >
                <motion.img
                  src={plates[0]?.image}
                  alt={plates[0]?.caption}
                  style={reduceMotion ? undefined : { y: heroY }}
                />
                <span className="detail-tilt-hint mono-tag" aria-hidden="true">
                  {is3DActive ? "3D TILT VIEW / CLICK TO ENLARGE" : "FLAT VIEW / CLICK TO ENLARGE"}
                </span>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="detail-narrative-band">
          <div className="section-container detail-narrative-grid">
            <div>
              <p className="eyebrow">Design notes</p>
              <h2 className="section-title">Spatial intent.</h2>
            </div>
            <div className="detail-narrative-body">
              <p className="detail-lead">{project.narrative}</p>
              <div className="material-list-wrap">
                <p className="mono-tag">Material palette</p>
                <ul className="material-chips">
                  {(project.materials || []).map((mat) => (
                    <li key={mat} className="material-chip">{mat}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="detail-gallery-band" aria-labelledby="plates-title">
          <div className="section-container">
            <div className="detail-gallery-head">
              <div>
                <p className="eyebrow">Drawing plates</p>
                <h2 id="plates-title" className="section-title">
                  Project gallery.
                </h2>
              </div>
              <div className="view-toggle" role="group" aria-label="Gallery layout mode">
                {LAYOUT_MODES.map((opt) => {
                  const Icon = opt.icon;
                  const active = galleryMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      className={`view-toggle-btn${active ? " is-selected" : ""}`}
                      onClick={() => setGalleryMode(opt.id)}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`detail-gallery-layout mode-${galleryMode}`}>
              {plates.map((plate, idx) => (
                <button
                  key={plate.id}
                  type="button"
                  className="detail-plate-btn"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${plate.title}`}
                >
                  <div className="detail-plate-img">
                    <img src={plate.image} alt={plate.caption} loading="lazy" />
                  </div>
                  <div className="detail-plate-meta">
                    <span className="mono-tag">{plate.code}</span>
                    <span className="detail-plate-cap">{plate.caption}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <nav className="project-pager" aria-label="Adjacent projects">
          <div className="section-container project-pager-grid">
            <Link to={`/portfolio/${prevProject.slug}`} className="pager-link">
              <span className="mono-tag">
                <ArrowLeft size={14} aria-hidden="true" /> Previous study
              </span>
              <strong>{prevProject.title}</strong>
            </Link>
            <Link to={`/portfolio/${nextProject.slug}`} className="pager-link is-next">
              <span className="mono-tag">
                Next study <ArrowRight size={14} aria-hidden="true" />
              </span>
              <strong>{nextProject.title}</strong>
            </Link>
          </div>
        </nav>
      </article>

      <LightboxModal
        items={plates}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </SiteShell>
  );
}
