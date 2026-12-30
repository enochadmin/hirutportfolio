import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Box, Eye, Layers, Pause, Play, RotateCcw, Tag } from "lucide-react";
import { g2HeroTwilight } from "../assets/images";

const PRESETS = [
  { id: "axon", label: "Axonometric", rx: 58, rz: -34, zoom: 0.96 },
  { id: "front", label: "Front Elevation", rx: 86, rz: 0, zoom: 1.0 },
  { id: "corner", label: "Aerial Corner", rx: 54, rz: 42, zoom: 0.96 },
  { id: "plan", label: "Top Plan", rx: 0, rz: 0, zoom: 1.02 },
];

const CALLOUTS = [
  { id: "01", label: "Glass Roof Parapet & Bulkhead", detail: "EL +10.8m / Penthouse access", side: "right", top: "14%" },
  { id: "02", label: "Cantilevered Box & LED Soffit", detail: "EL +7.2m / Second floor terrace", side: "left", top: "24%" },
  { id: "03", label: "Double-Height Curtain Wall", detail: "Black-mullioned living glazing", side: "right", top: "38%" },
  { id: "04", label: "Wrap-Around Glass Balcony", detail: "EL +3.6m / First floor loggia", side: "left", top: "50%" },
  { id: "05", label: "Vertical Stone Feature Spine", detail: "Split-face basalt anchor pier", side: "left", top: "70%" },
  { id: "06", label: "Timber-Slat Ground Cladding", detail: "EL +0.0m / Entry & living base", side: "right", top: "64%" },
  { id: "07", label: "Bollard Courtyard & Entry", detail: "Landscaped planters & driveway", side: "right", top: "82%" },
];

/**
 * Interactive 3D G+2 Modern Residence matching the uploaded architectural renders.
 * Features drag-to-orbit, keyboard arrows, auto-rotate, exploded floor levels,
 * spread-out callout leader lines, solid/wireframe/x-ray modes, and reference preview.
 */
export default function ArchitecturalModel3D() {
  const reduceMotion = useReducedMotion();
  const [rot, setRot] = useState({ rx: 58, rz: -34 });
  const [presetId, setPresetId] = useState("axon");
  const [explode, setExplode] = useState(32);
  const [viewStyle, setViewStyle] = useState("solid"); // solid | blueprint | xray
  const [showCallouts, setShowCallouts] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [zoom, setZoom] = useState(0.96);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, rx: 58, rz: -34 });

  useEffect(() => {
    if (!autoRotate || reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      if (!dragRef.current.active) {
        setPresetId("custom");
        setRot((cur) => ({ ...cur, rz: cur.rz + 0.6 }));
      }
    }, 32);
    return () => window.clearInterval(timer);
  }, [autoRotate, reduceMotion]);

  const applyPreset = (preset) => {
    setAutoRotate(false);
    setPresetId(preset.id);
    setRot({ rx: preset.rx, rz: preset.rz });
    setZoom(preset.zoom);
  };

  const resetView = () => {
    setAutoRotate(false);
    applyPreset(PRESETS[0]);
    setExplode(32);
    setViewStyle("solid");
    setShowCallouts(true);
  };

  const onPointerDown = (event) => {
    setAutoRotate(false);
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      rx: rot.rx,
      rz: rot.rz,
    };
  };

  const onPointerMove = (event) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.startX;
    const dy = event.clientY - dragRef.current.startY;
    setPresetId("custom");
    setRot({
      rx: Math.max(0, Math.min(88, dragRef.current.rx - dy * 0.4)),
      rz: dragRef.current.rz + dx * 0.5,
    });
  };

  const onPointerUp = (event) => {
    dragRef.current.active = false;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch (_err) {
      // Ignore already released capture.
    }
  };

  const onStageKeyDown = (event) => {
    const step = event.shiftKey ? 15 : 8;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setAutoRotate(false);
      setPresetId("custom");
      setRot((r) => ({ ...r, rz: r.rz - step }));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setAutoRotate(false);
      setPresetId("custom");
      setRot((r) => ({ ...r, rz: r.rz + step }));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setAutoRotate(false);
      setPresetId("custom");
      setRot((r) => ({ ...r, rx: Math.max(0, r.rx - step) }));
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setAutoRotate(false);
      setPresetId("custom");
      setRot((r) => ({ ...r, rx: Math.min(88, r.rx + step) }));
    }
  };

  const levelZ = (idx) => idx * (20 + explode * 0.36);
  const centerShiftY = Math.round(explode * 0.25 + (rot.rx > 70 ? 18 : 0));
  const isPlanView = rot.rx < 18;
  const displayCallouts = showCallouts && !isPlanView;
  const isSmooth = !reduceMotion && !dragRef.current.active && !autoRotate;

  return (
    <div className="g2model-layout">
      <div className="g2model-stage-wrap">
        <div
          className={`model3d-stage g2model-stage style-${viewStyle}`}
          role="application"
          tabIndex={0}
          aria-label="Interactive 3D G+2 Modern Residence model. Drag or use arrow keys to rotate."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onStageKeyDown}
        >
          <div className="model3d-hud-top">
            <span className="mono-tag">PRJ-01 / G+2 RESIDENCE 3D</span>
            <span className="mono-tag">
              RX {Math.round(rot.rx)}deg / RZ {Math.round(((rot.rz % 360) + 360) % 360)}deg
            </span>
          </div>

          {displayCallouts && (
            <div className="g2-callouts" aria-hidden="true">
              {CALLOUTS.map((note) => (
                <div
                  key={note.id}
                  className={`g2-callout side-${note.side}`}
                  style={{ top: note.top }}
                >
                  <span className="g2-callout-card">
                    <span className="mono-tag g2-callout-id">{note.id}</span>
                    <span className="g2-callout-text">
                      <strong>{note.label}</strong>
                      <span>{note.detail}</span>
                    </span>
                  </span>
                  <span className="g2-callout-line">
                    <span className="g2-callout-dot" />
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="model3d-viewport g2-viewport">
            <div
              className={`g2-building${isSmooth ? " is-smooth" : ""}`}
              style={{
                transform: `translateY(${centerShiftY}px) scale(${zoom}) rotateX(${rot.rx}deg) rotateZ(${rot.rz}deg)`,
              }}
            >
              {/* Site Apron, Driveway, Turf, White Planters, and Bollards */}
              <div className="g2-level g2-site" style={{ transform: "translateZ(0px)" }}>
                <div className="g2-site-pad" />
                <div className="g2-lawn-left" />
                <div className="g2-lawn-right" />
                <div className="g2-driveway" />
                <div className="g2-planter-a" />
                <div className="g2-planter-b" />
                <span className="g2-bollard b1" />
                <span className="g2-bollard b2" />
                <span className="g2-bollard b3" />
                <span className="g2-bollard b4" />
                <div className="g2-north" aria-hidden="true">
                  <span>N</span>
                  <i />
                </div>
              </div>

              {/* Ground Floor (EL +0.0m): Timber slats, Entry, Stone Spine, Curtain Base */}
              <div className="g2-level g2-floor-g" style={{ transform: `translateZ(${levelZ(1)}px)` }}>
                <div className="g2-box g2-body-g">
                  <span className="g2-f g2-f-front g2-wall-ground">
                    <i className="g2-window-small" />
                    <i className="g2-entry-door" />
                    <i className="g2-timber-band" />
                    <i className="g2-curtain-pane" />
                  </span>
                  <span className="g2-f g2-f-back" />
                  <span className="g2-f g2-f-left g2-wall-stone-side" />
                  <span className="g2-f g2-f-right g2-wall-side-light" />
                </div>
                <div className="g2-spine-pillar" />
                <div className="g2-entry-steps" />
              </div>

              {/* First Floor (EL +3.6m): Wrap-Around Slab, Glass Balcony, LED Soffit, Curtain Mid */}
              <div className="g2-level g2-floor-1" style={{ transform: `translateZ(${levelZ(2)}px)` }}>
                <div className="g2-slab g2-balcony-wrap">
                  <span className="g2-f g2-f-front g2-slab-edge" />
                  <span className="g2-f g2-f-back g2-slab-edge" />
                  <span className="g2-f g2-f-left g2-slab-edge" />
                  <span className="g2-f g2-f-right g2-slab-edge" />
                  <span className="g2-guard-front" />
                  <span className="g2-guard-left" />
                  <span className="g2-guard-right" />
                </div>
                <div className="g2-box g2-body-1">
                  <span className="g2-f g2-f-front g2-wall-f1">
                    <i className="g2-balcony-door" />
                    <i className="g2-curtain-pane is-tall" />
                  </span>
                  <span className="g2-f g2-f-back" />
                  <span className="g2-f g2-f-left g2-wall-stone-side" />
                  <span className="g2-f g2-f-right g2-wall-side-light" />
                </div>
                <div className="g2-soffit-led l1" />
                <div className="g2-soffit-led l2" />
              </div>

              {/* Second Floor (EL +7.2m): Cantilevered White Box, LED Grid, Double-Height Glass Top */}
              <div className="g2-level g2-floor-2" style={{ transform: `translateZ(${levelZ(3)}px)` }}>
                <div className="g2-box g2-cantilever-box">
                  <span className="g2-f g2-f-front g2-canti-front">
                    <i className="g2-canti-recess" />
                    <i className="g2-canti-rail" />
                  </span>
                  <span className="g2-f g2-f-back" />
                  <span className="g2-f g2-f-left g2-wall-white" />
                  <span className="g2-f g2-f-right g2-wall-white" />
                </div>
                <div className="g2-box g2-body-2-right">
                  <span className="g2-f g2-f-front g2-wall-f2-right">
                    <i className="g2-curtain-pane is-upper" />
                  </span>
                  <span className="g2-f g2-f-back" />
                  <span className="g2-f g2-f-left g2-wall-white" />
                  <span className="g2-f g2-f-right g2-wall-side-light" />
                </div>
                <div className="g2-soffit-led l-top" />
              </div>

              {/* Roof Terrace & Bulkhead (EL +10.8m) */}
              <div className="g2-level g2-roof" style={{ transform: `translateZ(${levelZ(4)}px)` }}>
                <div className="g2-slab g2-roof-deck">
                  <span className="g2-f g2-f-front g2-slab-edge" />
                  <span className="g2-f g2-f-back g2-slab-edge" />
                  <span className="g2-f g2-f-left g2-slab-edge" />
                  <span className="g2-f g2-f-right g2-slab-edge" />
                </div>
                <div className="g2-parapet-front" />
                <div className="g2-parapet-right" />
                <div className="g2-penthouse-cap" />
                <div className="g2-terrace-lounge-pad" />
              </div>
            </div>
          </div>

          <div className="model3d-hud-bottom">
            <span className="mono-tag">
              {isPlanView
                ? "TOP PLAN: DRIVEWAY / COURTYARD / ROOF TERRACE"
                : "DRAG TO ORBIT / ARROWS TO TILT"}
            </span>
            <span className="mono-tag">SCALE 1:75</span>
          </div>
        </div>
      </div>

      <div className="model3d-controls">
        <div className="g2-ref-card">
          <img src={g2HeroTwilight} alt="Reference G+2 Modern Residence twilight render" />
          <div>
            <span className="mono-tag">REFERENCE RENDER</span>
            <strong>G+2 Modern Residence</strong>
            <span className="g2-ref-sub">10.8m height / 3 levels + roof terrace</span>
          </div>
        </div>

        <div className="model3d-copy">
          <p className="eyebrow">Interactive G+2 3D view</p>
          <h2 className="section-title">Spread every layer apart.</h2>
          <p className="body-measure">
            Built directly from the G+2 Modern Residence elevations: double-height black-mullioned
            glazing, cantilevered white balcony boxes, linear LED soffit grids, dark stone spine,
            timber-slat base, and rooftop terrace parapet.
          </p>
        </div>

        <div className="control-group">
          <span className="field-label">Camera angle</span>
          <div className="chip-row" role="group" aria-label="3D camera presets">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                aria-pressed={presetId === preset.id}
                className={`pill-btn${presetId === preset.id ? " is-selected" : ""}`}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <div className="slider-header">
            <label htmlFor="explode-range" className="field-label">
              <Layers size={14} aria-hidden="true" />
              <span>Explode G+2 levels</span>
            </label>
            <span className="mono-tag">{explode}%</span>
          </div>
          <input
            id="explode-range"
            type="range"
            min="0"
            max="100"
            value={explode}
            onChange={(event) => setExplode(Number(event.target.value))}
            className="range-slider"
          />
        </div>

        <div className="control-group">
          <span className="field-label">Render style</span>
          <div className="chip-row" role="group" aria-label="3D render style">
            <button
              type="button"
              aria-pressed={viewStyle === "solid"}
              className={`pill-btn${viewStyle === "solid" ? " is-selected" : ""}`}
              onClick={() => setViewStyle("solid")}
            >
              <Box size={14} aria-hidden="true" />
              <span>Solid</span>
            </button>
            <button
              type="button"
              aria-pressed={viewStyle === "blueprint"}
              className={`pill-btn${viewStyle === "blueprint" ? " is-selected" : ""}`}
              onClick={() => setViewStyle("blueprint")}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Blueprint wireframe</span>
            </button>
            <button
              type="button"
              aria-pressed={viewStyle === "xray"}
              className={`pill-btn${viewStyle === "xray" ? " is-selected" : ""}`}
              onClick={() => setViewStyle("xray")}
            >
              <Layers size={14} aria-hidden="true" />
              <span>X-Ray</span>
            </button>
          </div>
        </div>

        <div className="model3d-action-row">
          <button
            type="button"
            className={`btn btn-secondary${showCallouts ? " is-selected" : ""}`}
            aria-pressed={showCallouts}
            onClick={() => setShowCallouts((c) => !c)}
          >
            <Tag size={15} aria-hidden="true" />
            <span>{showCallouts ? "Hide callouts" : "Show callouts"}</span>
          </button>
          <button
            type="button"
            className={`btn btn-secondary${autoRotate ? " is-selected" : ""}`}
            aria-pressed={autoRotate}
            onClick={() => setAutoRotate((a) => !a)}
          >
            {autoRotate ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            <span>{autoRotate ? "Pause orbit" : "Auto orbit"}</span>
          </button>
          <button type="button" className="btn btn-ghost" onClick={resetView}>
            <RotateCcw size={15} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
