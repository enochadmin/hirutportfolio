import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import SiteShell from "../components/SiteShell";
import ArchitecturalModel3D from "../components/ArchitecturalModel3D";
import KineticMarquee from "../components/KineticMarquee";
import videos from "../data/videos";
import * as images from "../assets/images";

function getYouTubeId(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) return parsed.searchParams.get("v");
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.slice(1);
  } catch (_err) {
    return null;
  }
  return null;
}

export default function Videos() {
  const [selected, setSelected] = useState(null);
  const closeRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selected) return undefined;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => closeRef.current?.focus(), 20);
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <SiteShell>
      <section className="subpage-hero" aria-labelledby="studio-title">
        <div className="section-container">
          <div className="subpage-hero-grid">
            <div>
              <p className="eyebrow">3D and motion studio</p>
              <h1 id="studio-title" className="subpage-title">
                Space tested in <em>motion.</em>
              </h1>
            </div>
            <p className="body-measure">
              Explore the interactive three-dimensional pavilion study below, or watch animated
              walkthroughs that reveal how light, material finish, and circulation perform before
              construction begins.
            </p>
          </div>
        </div>
      </section>

      <section className="spatial-band">
        <div className="section-container">
          <ArchitecturalModel3D />
        </div>
      </section>

      <KineticMarquee
        topWords={["Orbit", "Explode", "Section", "Walkthrough", "Daylight"]}
        bottomWords={["Elevation", "Axonometric", "Materiality", "Wireframe", "Proportion"]}
      />

      <section className="studio-reels-band" aria-labelledby="reels-title">
        <div className="section-container">
          <div className="section-header-split">
            <div>
              <p className="eyebrow">Walkthrough archive</p>
              <h2 id="reels-title" className="section-title">
                Animated reels.
              </h2>
            </div>
            <p className="body-measure">
              Select any study to play inline without leaving the studio, or open directly on
              YouTube.
            </p>
          </div>

          <div className="reels-grid">
            {videos.map((video, idx) => {
              const thumb = images[video.thumbnail] || images.image20;
              return (
                <article key={video.slug} className="reel-card">
                  <button
                    type="button"
                    className="reel-trigger"
                    onClick={() => setSelected(video)}
                    aria-label={`Play ${video.title}`}
                  >
                    <div className="reel-media">
                      <img src={thumb} alt={video.title} loading="lazy" />
                      <span className="reel-play-badge" aria-hidden="true">
                        <Play size={20} />
                      </span>
                      <span className="exhibit-badge mono-tag">
                        {String(idx + 1).padStart(2, "0")} / {video.duration}
                      </span>
                    </div>
                    <div className="reel-body">
                      <span className="mono-tag">{video.category}</span>
                      <h3>{video.title}</h3>
                      <p>{video.summary}</p>
                    </div>
                  </button>
                  <div className="reel-foot">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setSelected(video)}
                    >
                      Play here
                    </button>
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-arrow-link"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                className="lightbox-backdrop"
                role="dialog"
                aria-modal="true"
                aria-labelledby="video-dialog-title"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                onClick={() => setSelected(null)}
              >
                <motion.div
                  className="video-dialog"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="lightbox-toolbar">
                    <div>
                      <span className="mono-tag">{selected.category} / {selected.duration}</span>
                      <h3 id="video-dialog-title" className="lightbox-title">{selected.title}</h3>
                    </div>
                    <div className="lightbox-actions">
                      <a
                        href={selected.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <span>Open YouTube</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      <button
                        ref={closeRef}
                        type="button"
                        className="icon-btn"
                        aria-label="Close video player"
                        onClick={() => setSelected(null)}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="video-embed-wrap">
                    <iframe
                      src={`https://www.youtube.com/embed/${getYouTubeId(selected.youtubeUrl)}?autoplay=1`}
                      title={selected.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </SiteShell>
  );
}
