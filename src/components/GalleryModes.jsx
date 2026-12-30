import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Columns3, Expand, Grid, Layers } from "lucide-react";

const MODES = [
  { id: "parallax", label: "Parallax Columns", icon: Columns3 },
  { id: "sheet", label: "3D Contact Sheet", icon: Grid },
  { id: "deck", label: "Spatial Deck", icon: Layers },
];

function ParallaxGallery({ items, onSelect }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const colA = useTransform(scrollYProgress, [0, 1], ["0%", "3%"]);
  const colB = useTransform(scrollYProgress, [0, 1], ["3%", "-1.5%"]);
  const colC = useTransform(scrollYProgress, [0, 1], ["1%", "4%"]);

  const columns = [
    { items: items.filter((_, i) => i % 3 === 0), y: colA, indices: items.map((_, i) => i).filter((i) => i % 3 === 0) },
    { items: items.filter((_, i) => i % 3 === 1), y: colB, indices: items.map((_, i) => i).filter((i) => i % 3 === 1) },
    { items: items.filter((_, i) => i % 3 === 2), y: colC, indices: items.map((_, i) => i).filter((i) => i % 3 === 2) },
  ];

  return (
    <div ref={ref} className="gallery-parallax-grid">
      {columns.map((col, cIdx) => (
        <motion.div
          key={`col-${cIdx}`}
          className={`gallery-parallax-col col-${cIdx + 1}`}
          style={reduceMotion ? undefined : { y: col.y }}
        >
          {col.items.map((item, localIdx) => {
            const globalIdx = col.indices[localIdx];
            return (
              <button
                key={item.id}
                type="button"
                className={`gallery-plate${localIdx % 2 === 0 ? " is-tall" : ""}`}
                onClick={() => onSelect(globalIdx)}
                aria-label={`Inspect ${item.title}, ${item.tag}`}
              >
                <div className="gallery-plate-media">
                  <img src={item.image} alt={`${item.title}, ${item.tag}`} loading="lazy" />
                  <span className="gallery-plate-zoom" aria-hidden="true">
                    <Expand size={15} />
                  </span>
                </div>
                <div className="gallery-plate-meta">
                  <span className="mono-tag">{item.code}</span>
                  <strong>{item.title}</strong>
                  <span className="gallery-plate-tag">{item.tag}</span>
                </div>
              </button>
            );
          })}
        </motion.div>
      ))}
    </div>
  );
}

function ContactSheetGallery({ items, onSelect }) {
  return (
    <div className="sheet-stage">
      <div className="sheet-grid-3d">
        {items.slice(0, 9).map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="sheet-tile"
            onClick={() => onSelect(idx)}
            aria-label={`Open ${item.title} from contact sheet`}
          >
            <img src={item.image} alt={`${item.title}, ${item.tag}`} loading="lazy" />
            <span className="sheet-tile-overlay">
              <span className="mono-tag">{item.code}</span>
              <strong>{item.title}</strong>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SpatialDeckGallery({ items, onSelect }) {
  const [cursor, setCursor] = useState(0);
  const deckItems = items.slice(0, 8);
  const total = deckItems.length;

  const prev = () => setCursor((c) => (c - 1 + total) % total);
  const next = () => setCursor((c) => (c + 1) % total);
  const active = deckItems[cursor];

  const onDeckKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    }
  };

  return (
    <div className="deck-layout" onKeyDown={onDeckKeyDown}>
      <div className="deck-stage" aria-live="polite">
        {deckItems.map((item, idx) => {
          let rel = idx - cursor;
          if (rel > total / 2) rel -= total;
          if (rel < -total / 2) rel += total;
          const abs = Math.abs(rel);
          const hidden = abs > 3;

          return (
            <button
              key={item.id}
              type="button"
              className={`deck-card${rel === 0 ? " is-front" : ""}`}
              style={{
                opacity: hidden ? 0 : Math.max(0.28, 1 - abs * 0.22),
                zIndex: total - abs,
                transform: `translate3d(${rel * 16}%, ${abs * 14}px, ${-abs * 110}px) rotateY(${rel * -14}deg) rotateZ(${rel * 2}deg) scale(${Math.max(0.76, 1 - abs * 0.08)})`,
                pointerEvents: hidden ? "none" : "auto",
              }}
              aria-label={rel === 0 ? `Open ${item.title} full screen` : `Bring ${item.title} to front`}
              onClick={() => (rel === 0 ? onSelect(idx) : setCursor(idx))}
            >
              <img src={item.image} alt={`${item.title}, ${item.tag}`} loading="lazy" />
              <div className="deck-card-label">
                <span className="mono-tag">{item.code}</span>
                <strong>{item.title}</strong>
              </div>
            </button>
          );
        })}
      </div>

      <div className="deck-controls">
        <div className="deck-readout">
          <span className="mono-tag">
            PLATE {String(cursor + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <h3>{active.title}</h3>
          <p className="text-secondary-copy">{active.tag} study. Select the front plate to inspect at full resolution.</p>
        </div>
        <div className="deck-btn-row">
          <button type="button" className="icon-btn" aria-label="Previous plate" onClick={prev}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" className="icon-btn" aria-label="Next plate" onClick={next}>
            <ArrowRight size={18} />
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onSelect(cursor)}>
            <Expand size={16} aria-hidden="true" />
            <span>Inspect plate</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GalleryModes({ items, onSelect }) {
  const [mode, setMode] = useState("parallax");

  return (
    <div className="gallery-modes">
      <div className="gallery-modes-bar" role="tablist" aria-label="Architectural gallery view mode">
        {MODES.map((entry) => {
          const Icon = entry.icon;
          const isSelected = mode === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`mode-tab${isSelected ? " is-selected" : ""}`}
              onClick={() => setMode(entry.id)}
            >
              {isSelected && (
                <motion.span
                  layoutId="gallery-mode-pill"
                  className="mode-tab-bg"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              )}
              <Icon size={15} aria-hidden="true" className="mode-tab-icon" />
              <span className="mode-tab-label">{entry.label}</span>
            </button>
          );
        })}
      </div>

      <div className="gallery-modes-panel" role="tabpanel">
        {mode === "parallax" && <ParallaxGallery items={items} onSelect={onSelect} />}
        {mode === "sheet" && <ContactSheetGallery items={items} onSelect={onSelect} />}
        {mode === "deck" && <SpatialDeckGallery items={items} onSelect={onSelect} />}
      </div>
    </div>
  );
}
