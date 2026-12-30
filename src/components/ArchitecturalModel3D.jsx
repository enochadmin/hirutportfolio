import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Box, Layers, RotateCcw } from "lucide-react";

const PRESETS = [
  { id: "axon", label: "Axonometric", rx: 58, rz: -38, zoom: 1 },
  { id: "plan", label: "Top Plan", rx: 0, rz: 0, zoom: 1.06 },
  { id: "elev", label: "Elevation", rx: 86, rz: 0, zoom: 1.02 },
  { id: "corner", label: "Corner View", rx: 66, rz: 42, zoom: 1.04 },
];

/**
 * Interactive CSS 3D architectural pavilion study.
 * Supports drag-to-orbit, keyboard arrows, camera presets, exploded floor slabs,
 * and solid-massing vs blueprint-wireframe rendering.
 */
export default function ArchitecturalModel3D() {
  const reduceMotion = useReducedMotion();
  const [rot, setRot] = useState({ rx: 58, rz: -38 });
  const [presetId, setPresetId] = useState("axon");
  const [explode, setExplode] = useState(22);
  const [wireframe, setWireframe] = useState(false);
  const [zoom, setZoom] = useState(1);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, rx: 58, rz: -38 });

  const applyPreset = (preset) => {
    setPresetId(preset.id);
    setRot({ rx: preset.rx, rz: preset.rz });
    setZoom(preset.zoom);
  };

  const resetView = () => {
    applyPreset(PRESETS[0]);
    setExplode(22);
    setWireframe(false);
  };

  const onPointerDown = (event) => {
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
      // Ignore release errors when pointer was already dropped.
    }
  };

  const onStageKeyDown = (event) => {
    const step = event.shiftKey ? 15 : 8;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPresetId("custom");
      setRot((r) => ({ ...r, rz: r.rz - step }));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPresetId("custom");
      setRot((r) => ({ ...r, rz: r.rz + step }));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setPresetId("custom");
      setRot((r) => ({ ...r, rx: Math.max(0, r.rx - step) }));
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setPresetId("custom");
      setRot((r) => ({ ...r, rx: Math.min(88, r.rx + step) }));
    }
  };

  const gap = (layerIndex) => layerIndex * (18 + explode * 0.42);
  const liftOffset = Math.round(explode * 0.28 + (rot.rx > 72 ? 22 : 0));
  const showFloatingTags = rot.rx >= 20;
  const transitionClass = reduceMotion || dragRef.current.active ? "" : " is-smooth";

  return (
    <div className="model3d-layout">
      <div className="model3d-stage-wrap">
        <div
          className={`model3d-stage${wireframe ? " is-wireframe" : ""}`}
          role="application"
          tabIndex={0}
          aria-label="Interactive 3D architectural massing study. Drag or use arrow keys to rotate."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onStageKeyDown}
        >
          <div className="model3d-hud-top">
            <span className="mono-tag">STUDY 01 / PAVILION</span>
            <span className="mono-tag">
              RX {Math.round(rot.rx)}deg / RZ {Math.round(((rot.rz % 360) + 360) % 360)}deg
            </span>
          </div>

          <div className="model3d-viewport">
            <div
              className={`arch-scene${transitionClass}`}
              style={{
                transform: `translateY(${liftOffset}px) scale(${zoom}) rotateX(${rot.rx}deg) rotateZ(${rot.rz}deg)`,
              }}
            >
              {/* Layer 0: Site Grid and Ground Plinth */}
              <div className="arch-layer arch-site" style={{ transform: "translateZ(0px)" }}>
                <div className="arch-site-grid" />
                <div className="arch-north-arrow" aria-hidden="true">
                  <span>N</span>
                  <i />
                </div>
                <div className="arch-pool" />
                <div className="arch-plinth-step" />
              </div>

              {/* Layer 1: Ground Floor Core and Colonnade */}
              <div className="arch-layer arch-ground" style={{ transform: `translateZ(${gap(1)}px)` }}>
                <div className="arch-slab arch-slab-ground">
                  <span className="arch-face arch-face-front" />
                  <span className="arch-face arch-face-back" />
                  <span className="arch-face arch-face-left" />
                  <span className="arch-face arch-face-right" />
                </div>
                <div className="arch-core-wall" />
                <div className="arch-glass-box" />
                <div className="arch-col c1" />
                <div className="arch-col c2" />
                <div className="arch-col c3" />
                <div className="arch-col c4" />
                {showFloatingTags && <div className="arch-layer-tag">EL +0.0m / PLAZA</div>}
              </div>

              {/* Layer 2: Mezzanine and Cantilevered Balcony */}
              <div className="arch-layer arch-mid" style={{ transform: `translateZ(${gap(2)}px)` }}>
                <div className="arch-slab arch-slab-cantilever">
                  <span className="arch-face arch-face-front" />
                  <span className="arch-face arch-face-back" />
                  <span className="arch-face arch-face-left" />
                  <span className="arch-face arch-face-right" />
                </div>
                <div className="arch-balcony-rail" />
                <div className="arch-room-volume" />
                {showFloatingTags && <div className="arch-layer-tag">EL +3.6m / GALLERY</div>}
              </div>

              {/* Layer 3: Upper Studio and Timber Pergola */}
              <div className="arch-layer arch-roof" style={{ transform: `translateZ(${gap(3)}px)` }}>
                <div className="arch-slab arch-slab-roof">
                  <span className="arch-face arch-face-front" />
                  <span className="arch-face arch-face-back" />
                  <span className="arch-face arch-face-left" />
                  <span className="arch-face arch-face-right" />
                </div>
                <div className="arch-pergola">
                  <span /><span /><span /><span /><span /><span />
                </div>
                <div className="arch-skylight" />
                {showFloatingTags && <div className="arch-layer-tag">EL +7.2m / CANOPY</div>}
              </div>
            </div>
          </div>

          <div className="model3d-hud-bottom">
            <span className="mono-tag">
              {showFloatingTags ? "DRAG TO ORBIT / ARROWS TO TILT" : "PLAN VIEW: PLAZA / GALLERY / CANOPY"}
            </span>
            <span className="mono-tag">SCALE 1:100</span>
          </div>
        </div>
      </div>

      <div className="model3d-controls">
        <div className="model3d-copy">
          <p className="eyebrow">Interactive 3D view</p>
          <h2 className="section-title">Inspect the spatial layers.</h2>
          <p className="body-measure">
            Every design is tested as stacked planes of structure, daylight, and open terrace.
            Orbit the study, switch camera angles, or separate the floor slabs to inspect how
            circulation moves from ground plaza to roof pergola.
          </p>
        </div>

        <div className="control-group">
          <span className="field-label">Camera preset</span>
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
              <span>Explode floor layers</span>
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

        <div className="model3d-action-row">
          <button
            type="button"
            className={`btn btn-secondary${wireframe ? " is-selected" : ""}`}
            aria-pressed={wireframe}
            onClick={() => setWireframe((w) => !w)}
          >
            <Box size={16} aria-hidden="true" />
            <span>{wireframe ? "Solid massing" : "Blueprint wireframe"}</span>
          </button>
          <button type="button" className="btn btn-ghost" onClick={resetView}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Reset view</span>
          </button>
        </div>
      </div>
    </div>
  );
}
