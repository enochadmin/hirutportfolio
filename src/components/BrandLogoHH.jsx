/**
 * Custom geometric HH architectural monogram.
 * Features interlocking cantilevered H portals inspired by double-height slabs.
 * Supports both compact mark mode and layered 3D Wave sculptural mode.
 */
export function HHLogoSvg({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 48"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Chamfered structural frame tick */}
      <path
        d="M3 10L10 3H61V38L54 45H3V10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.45"
      />
      {/* Left H structural portal */}
      <path
        d="M12 37V11H16.5V21.5H27.5V11H32V37H27.5V26H16.5V37H12Z"
        fill="currentColor"
      />
      {/* Shared cantilevered beam + Right H portal */}
      <path
        d="M27.5 21.5H47.5V11H52V37H47.5V26H36.5V37H32V11H36.5V21.5"
        fill="currentColor"
        opacity="0.82"
      />
      {/* Subtle architectural datum bar */}
      <line x1="12" y1="41" x2="52" y2="41" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

const WAVE_LAYERS = [0, 1, 2, 3, 4, 5, 6];

export function HHLogoWave({ size = "sm", className = "" }) {
  return (
    <span className={`hh-wave hh-wave-${size} ${className}`} aria-hidden="true">
      <span className="hh-wave-stack">
        {WAVE_LAYERS.map((layer) => (
          <span
            key={layer}
            className={`hh-wave-slice${layer === WAVE_LAYERS.length - 1 ? " is-front" : ""}`}
            style={{ "--slice-idx": layer }}
          >
            <HHLogoSvg className="hh-wave-svg" />
          </span>
        ))}
      </span>
    </span>
  );
}

export default HHLogoSvg;
