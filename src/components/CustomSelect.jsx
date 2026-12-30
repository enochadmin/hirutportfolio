import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

/**
 * Accessible custom listbox picker replacing native select controls.
 * Supports keyboard arrows, Home/End, Escape, Enter/Space, and typeahead.
 */
export default function CustomSelect({
  label,
  value,
  options,
  onChange,
  placeholder = "Select an option",
  disabled = false,
  error = "",
  id,
}) {
  const generatedId = useId();
  const controlId = id || generatedId;
  const labelId = `${controlId}-label`;
  const valueId = `${controlId}-value`;
  const listboxId = `${controlId}-listbox`;
  const errorId = `${controlId}-error`;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const typeBuffer = useRef("");
  const typeTimer = useRef(null);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);

  const normalized = useMemo(
    () => options.map((opt) => (typeof opt === "string" ? { value: opt, label: opt } : opt)),
    [options]
  );

  const selectedIndex = normalized.findIndex((opt) => opt.value === value);
  const selectedOption = selectedIndex >= 0 ? normalized[selectedIndex] : null;

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (typeTimer.current) window.clearTimeout(typeTimer.current);
    };
  }, []);

  const openList = (startIndex) => {
    if (disabled) return;
    setActiveIndex(startIndex >= 0 ? startIndex : 0);
    setOpen(true);
  };

  const commitIndex = (idx) => {
    const opt = normalized[idx];
    if (!opt) return;
    onChange(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (disabled) return;
    const max = normalized.length - 1;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) openList(selectedIndex >= 0 ? selectedIndex : 0);
      else setActiveIndex((idx) => (idx < max ? idx + 1 : 0));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) openList(selectedIndex >= 0 ? selectedIndex : max);
      else setActiveIndex((idx) => (idx > 0 ? idx - 1 : max));
      return;
    }
    if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }
    if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(max);
      return;
    }
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      commitIndex(activeIndex);
      return;
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      typeBuffer.current += event.key.toLowerCase();
      if (typeTimer.current) window.clearTimeout(typeTimer.current);
      typeTimer.current = window.setTimeout(() => {
        typeBuffer.current = "";
      }, 550);
      const match = normalized.findIndex((opt) =>
        opt.label.toLowerCase().startsWith(typeBuffer.current)
      );
      if (match >= 0) {
        if (!open) openList(match);
        else setActiveIndex(match);
      }
    }
  };

  return (
    <div className="cselect" ref={rootRef}>
      {label && (
        <span id={labelId} className="field-label" onClick={() => triggerRef.current?.focus()}>
          {label}
        </span>
      )}
      <button
        ref={triggerRef}
        id={controlId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-labelledby={label ? `${labelId} ${valueId}` : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`cselect-trigger${error ? " is-error" : ""}${open ? " is-open" : ""}`}
        onClick={() => (open ? setOpen(false) : openList(selectedIndex))}
        onKeyDown={handleKeyDown}
      >
        <span id={valueId} className={selectedOption ? "cselect-value" : "cselect-placeholder"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className="cselect-chevron" aria-hidden="true">
          <ChevronDown size={16} />
        </span>
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          tabIndex={-1}
          aria-label={label || placeholder}
          className="cselect-popover"
        >
          {normalized.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isActive = idx === activeIndex;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                className={`cselect-option${isSelected ? " is-selected" : ""}${isActive ? " is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => commitIndex(idx)}
              >
                <span>{opt.label}</span>
                {isSelected && <Check size={15} aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}

      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
