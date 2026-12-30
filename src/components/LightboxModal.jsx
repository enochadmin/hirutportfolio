import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

export default function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const reduceMotion = useReducedMotion();
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => closeRef.current?.focus(), 20);

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
      if (event.key === "ArrowLeft") onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  const modal = (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={current.title || "Architectural plate preview"}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-frame"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox-toolbar">
              <div className="lightbox-meta">
                <span className="mono-tag">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                {current.code && <span className="mono-tag">{current.code}</span>}
                <strong className="lightbox-title">{current.title}</strong>
              </div>
              <div className="lightbox-actions">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={zoomed ? "Reset zoom" : "Zoom in plate"}
                  aria-pressed={zoomed}
                  onClick={() => setZoomed((z) => !z)}
                >
                  {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  className="icon-btn"
                  aria-label="Close preview"
                  onClick={onClose}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                aria-label="Previous plate"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
              >
                <ChevronLeft size={22} />
              </button>
              <div className={`lightbox-img-wrap${zoomed ? " is-zoomed" : ""}`}>
                <img
                  src={current.image}
                  alt={current.caption || current.title}
                  onClick={() => setZoomed((z) => !z)}
                />
              </div>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label="Next plate"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="lightbox-footer">
              <p className="lightbox-caption">{current.caption || current.tag || current.title}</p>
              <div className="lightbox-thumbs" role="tablist" aria-label="Gallery plates">
                {items.map((item, idx) => (
                  <button
                    key={item.id || `${item.title}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View plate ${idx + 1}: ${item.title}`}
                    className={`lightbox-thumb${idx === activeIndex ? " is-selected" : ""}`}
                    onClick={() => onNavigate(idx)}
                  >
                    <img src={item.image} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return modal;
  return createPortal(modal, document.body);
}
