import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Move, RotateCcw } from "lucide-react";

const DEFAULT_DIMS = { w: 96, h: 96, d: 96 };
const DEFAULT_ROT = { rx: -22, ry: 34 };
const MIN_DIM = 46;
const MAX_DIM = 152;

/**
 * Mouse-reactive, draggable, unevenly resizable 3D architectural prism.
 * Drag the body to orbit; drag the X/Y/Z axis handles (or Shift+Arrow keys)
 * to reshape the volume into unequal widths, heights, and depths.
 */
export default function InteractiveCube3D() {
  const reduceMotion = useReducedMotion();
  const [dims, setDims] = useState(DEFAULT_DIMS);
  const [rot, setRot] = useState(DEFAULT_ROT);
  const [cursorTilt, setCursorTilt] = useState({ rx: 0, ry: 0 });
  const [dragMode, setDragMode] = useState(null);
  const wrapRef = useRef(null);
  const dragRef = useRef({
    mode: null,
    startX: 0,
    startY: 0,
    dims: DEFAULT_DIMS,
    rot: DEFAULT_ROT,
  });

  useEffect(() => {
    if (reduceMotion) return undefined;
    const onWindowMove = (event) => {
      if (dragRef.current.mode) return;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (event.clientX - cx) / 360));
      const dy = Math.max(-1, Math.min(1, (event.clientY - cy) / 360));
      setCursorTilt({ rx: -dy * 14, ry: dx * 18 });
    };
    window.addEventListener("pointermove", onWindowMove, { passive: true });
    return () => window.removeEventListener("pointermove", onWindowMove);
  }, [reduceMotion]);

  const startDrag = (mode, event) => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      mode,
      startX: event.clientX,
      startY: event.clientY,
      dims: { ...dims },
      rot: { ...rot },
    };
    setDragMode(mode);
  };

  const onDragMove = (event) => {
    if (!dragRef.current.mode) return;
    const dx = event.clientX - dragRef.current.startX;
    const dy = event.clientY - dragRef.current.startY;
    const mode = dragRef.current.mode;
    const base = dragRef.current.dims;

    if (mode === "orbit") {
      setRot({
        rx: Math.max(-75, Math.min(75, dragRef.current.rot.rx - dy * 0.55)),
        ry: dragRef.current.rot.ry + dx * 0.65,
      });
    } else if (mode === "width") {
      setDims((cur) => ({ ...cur, w: Math.max(MIN_DIM, Math.min(MAX_DIM, base.w + dx * 0.9)) }));
    } else if (mode === "height") {
      setDims((cur) => ({ ...cur, h: Math.max(MIN_DIM, Math.min(MAX_DIM, base.h - dy * 0.9)) }));
    } else if (mode === "depth") {
      setDims((cur) => ({ ...cur, d: Math.max(MIN_DIM, Math.min(MAX_DIM, base.d + (dx + dy) * 0.6)) }));
    } else if (mode === "corner") {
      setDims({
        w: Math.max(MIN_DIM, Math.min(MAX_DIM, base.w + dx * 0.8)),
        h: Math.max(MIN_DIM, Math.min(MAX_DIM, base.h - dy * 0.7)),
        d: Math.max(MIN_DIM, Math.min(MAX_DIM, base.d + (dx - dy) * 0.35)),
      });
    }
  };

  const endDrag = (event) => {
    dragRef.current.mode = null;
    setDragMode(null);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch (_err) {
      // Ignore if capture was already released.
    }
  };

  const onKeyDown = (event) => {
    const step = 10;
    if (event.shiftKey) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setDims((c) => ({ ...c, w: Math.min(MAX_DIM, c.w + step) }));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setDims((c) => ({ ...c, w: Math.max(MIN_DIM, c.w - step) }));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setDims((c) => ({ ...c, h: Math.min(MAX_DIM, c.h + step) }));
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setDims((c) => ({ ...c, h: Math.max(MIN_DIM, c.h - step) }));
      }
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setRot((r) => ({ ...r, ry: r.ry + step }));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setRot((r) => ({ ...r, ry: r.ry - step }));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setRot((r) => ({ ...r, rx: Math.max(-75, r.rx - step) }));
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setRot((r) => ({ ...r, rx: Math.min(75, r.rx + step) }));
    }
  };

  const resetShape = () => {
    setDims(DEFAULT_DIMS);
    setRot(DEFAULT_ROT);
  };

  const { w, h, d } = dims;
  const rxFinal = rot.rx + cursorTilt.rx;
  const ryFinal = rot.ry + cursorTilt.ry;
  const metersW = (w / 24).toFixed(1);
  const metersH = (h / 24).toFixed(1);
  const metersD = (d / 24).toFixed(1);

  return (
    <div className="icube-widget" ref={wrapRef}>
      <div
        className={`icube-stage${dragMode ? " is-dragging" : ""}`}
        role="application"
        tabIndex={0}
        aria-label="Interactive 3D massing prism. Move cursor to tilt, drag to rotate, drag corner handles or use Shift plus arrow keys to resize unevenly."
        onPointerDown={(e) => startDrag("orbit", e)}
        onPointerMove={onDragMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <div
          className={`icube-prism${dragMode ? "" : " is-smooth"}`}
          style={{
            width: `${w}px`,
            height: `${h}px`,
            transform: `rotateX(${rxFinal}deg) rotateY(${ryFinal}deg)`,
          }}
        >
          {/* Front and Back faces */}
          <span
            className="icube-face icube-front"
            style={{ width: `${w}px`, height: `${h}px`, transform: `translateZ(${d / 2}px)` }}
          />
          <span
            className="icube-face icube-back"
            style={{ width: `${w}px`, height: `${h}px`, transform: `rotateY(180deg) translateZ(${d / 2}px)` }}
          />
          {/* Left and Right faces */}
          <span
            className="icube-face icube-right"
            style={{
              width: `${d}px`,
              height: `${h}px`,
              left: `${(w - d) / 2}px`,
              transform: `rotateY(90deg) translateZ(${w / 2}px)`,
            }}
          />
          <span
            className="icube-face icube-left"
            style={{
              width: `${d}px`,
              height: `${h}px`,
              left: `${(w - d) / 2}px`,
              transform: `rotateY(-90deg) translateZ(${w / 2}px)`,
            }}
          />
          {/* Top and Bottom faces */}
          <span
            className="icube-face icube-top"
            style={{
              width: `${w}px`,
              height: `${d}px`,
              top: `${(h - d) / 2}px`,
              transform: `rotateX(90deg) translateZ(${h / 2}px)`,
            }}
          />
          <span
            className="icube-face icube-bottom"
            style={{
              width: `${w}px`,
              height: `${d}px`,
              top: `${(h - d) / 2}px`,
              transform: `rotateX(-90deg) translateZ(${h / 2}px)`,
            }}
          />

          {/* Interactive axis resize handles */}
          <button
            type="button"
            className="icube-handle h-x"
            aria-label="Drag to resize width"
            style={{ transform: `translate3d(${w}px, ${h / 2}px, ${d / 2}px)` }}
            onPointerDown={(e) => startDrag("width", e)}
            onPointerMove={onDragMove}
            onPointerUp={endDrag}
          >
            W
          </button>
          <button
            type="button"
            className="icube-handle h-y"
            aria-label="Drag to resize height"
            style={{ transform: `translate3d(${w / 2}px, 0px, ${d / 2}px)` }}
            onPointerDown={(e) => startDrag("height", e)}
            onPointerMove={onDragMove}
            onPointerUp={endDrag}
          >
            H
          </button>
          <button
            type="button"
            className="icube-handle h-z"
            aria-label="Drag to stretch depth"
            style={{ transform: `translate3d(${w / 2}px, ${h}px, ${d / 2}px)` }}
            onPointerDown={(e) => startDrag("depth", e)}
            onPointerMove={onDragMove}
            onPointerUp={endDrag}
          >
            D
          </button>
          <button
            type="button"
            className="icube-handle h-corner"
            aria-label="Drag corner to stretch unevenly"
            style={{ transform: `translate3d(${w}px, 0px, ${d / 2}px)` }}
            onPointerDown={(e) => startDrag("corner", e)}
            onPointerMove={onDragMove}
            onPointerUp={endDrag}
          >
            <Move size={11} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="icube-meta">
        <span className="mono-tag icube-dims">
          {metersW}x{metersH}x{metersD}m
        </span>
        <button
          type="button"
          className="icube-reset"
          onClick={resetShape}
          aria-label="Reset 3D prism shape"
        >
          <RotateCcw size={12} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
