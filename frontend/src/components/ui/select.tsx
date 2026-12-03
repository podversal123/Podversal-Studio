"use client";

import {
  Children,
  Fragment,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ReactElement, ReactNode, SelectHTMLAttributes } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

/**
 * A styled dropdown that is used exactly like a native <select>: pass <option> and <optgroup>
 * children, and `value` / `onChange`, or spread react-hook-form's `register(...)` on it.
 *
 * Under the hood a real <select> still holds the value (hidden), so forms, `register`, `name`
 * and refs keep working. Picking an item sets that select and fires a normal `change` event.
 * The list opens in a portal, so no card or modal can clip it, and it flips upward when there
 * is not enough room below.
 */

type Item = { kind: "option"; value: string; label: string; disabled: boolean } | { kind: "group"; label: string };

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children);
  return "";
}

function collect(children: ReactNode, out: Item[]) {
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    const el = child as ReactElement<{ children?: ReactNode; value?: unknown; label?: string; disabled?: boolean }>;
    if (el.type === Fragment) return collect(el.props.children, out);
    if (el.type === "optgroup") {
      out.push({ kind: "group", label: String(el.props.label ?? "") });
      return collect(el.props.children, out);
    }
    if (el.type === "option") {
      const label = textOf(el.props.children);
      out.push({
        kind: "option",
        value: el.props.value !== undefined ? String(el.props.value) : label,
        label,
        disabled: !!el.props.disabled,
      });
    }
  });
}

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  /** Classes for the closed field, so it matches whichever form it sits in. */
  className?: string;
};

const Select = forwardRef<HTMLSelectElement, Props>(function Select(
  { className = "", children, disabled, id, "aria-label": ariaLabel, ...rest },
  ref,
) {
  const nativeRef = useRef<HTMLSelectElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => nativeRef.current as HTMLSelectElement);

  const uid = useId();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [active, setActive] = useState(-1);
  const [pos, setPos] = useState<{ left: number; width: number; top?: number; bottom?: number; max: number } | null>(null);

  const items: Item[] = [];
  collect(children, items);
  const options = items.filter((i): i is Extract<Item, { kind: "option" }> => i.kind === "option");
  const selected = options.find((o) => o.value === current);
  // an empty-valued option acts as the placeholder
  const showingPlaceholder = !selected || selected.value === "";

  // Keep the shown value in step with the hidden select (react-hook-form sets it directly)
  useEffect(() => {
    const v = nativeRef.current?.value ?? "";
    if (v !== current) setCurrent(v);
  });

  const place = useCallback(() => {
    const t = triggerRef.current;
    if (!t) return;
    const r = t.getBoundingClientRect();
    const below = window.innerHeight - r.bottom - 12;
    const above = r.top - 12;
    const wantUp = below < 200 && above > below;
    const max = Math.max(140, Math.min(288, wantUp ? above : below));
    setPos(
      wantUp
        ? { left: r.left, width: r.width, bottom: window.innerHeight - r.top + 6, max }
        : { left: r.left, width: r.width, top: r.bottom + 6, max },
    );
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    place();
    const onMove = () => place();
    window.addEventListener("resize", onMove);
    window.addEventListener("scroll", onMove, true);
    return () => {
      window.removeEventListener("resize", onMove);
      window.removeEventListener("scroll", onMove, true);
    };
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const n = e.target as Node;
      if (panelRef.current?.contains(n) || triggerRef.current?.contains(n)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // bring the chosen row into view when the list opens
  useEffect(() => {
    if (!open || !pos) return;
    panelRef.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [open, active, pos]);

  const openList = () => {
    if (disabled) return;
    const i = options.findIndex((o) => o.value === current && !o.disabled);
    setActive(i >= 0 ? i : options.findIndex((o) => !o.disabled));
    setOpen(true);
  };

  const choose = (value: string) => {
    const el = nativeRef.current;
    if (el && el.value !== value) {
      el.value = value;
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
    setCurrent(value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const step = (dir: 1 | -1) => {
    let i = active;
    for (let n = 0; n < options.length; n++) {
      i = (i + dir + options.length) % options.length;
      if (!options[i].disabled) return setActive(i);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(options.findIndex((o) => !o.disabled));
    } else if (e.key === "End") {
      e.preventDefault();
      for (let i = options.length - 1; i >= 0; i--) if (!options[i].disabled) return setActive(i);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (active >= 0) choose(options[active].value);
    } else if (e.key === "Tab") {
      setOpen(false);
    } else if (e.key.length === 1) {
      const k = e.key.toLowerCase();
      const from = Math.max(active, -1);
      const order = options.map((_, n) => (from + 1 + n) % options.length);
      const hit = order.find((i) => !options[i].disabled && options[i].label.toLowerCase().startsWith(k));
      if (hit !== undefined) setActive(hit);
    }
  };

  let optionIndex = -1;

  return (
    <>
      {/* the real select: holds the value for forms and react-hook-form, never shown */}
      <select
        {...rest}
        ref={nativeRef}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        style={{ position: "absolute" }}
      >
        {children}
      </select>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={uid}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        onBlur={() => nativeRef.current?.dispatchEvent(new FocusEvent("focusout", { bubbles: true }))}
        className={
          className +
          " flex cursor-pointer items-center justify-between gap-3 text-left disabled:cursor-not-allowed disabled:opacity-50"
        }
      >
        <span className={"min-w-0 flex-1 truncate " + (showingPlaceholder ? "opacity-55" : "")}>
          {selected ? selected.label : options[0]?.label ?? ""}
        </span>
        <ChevronDown
          aria-hidden
          className={"h-4 w-4 shrink-0 opacity-60 transition-transform duration-200 " + (open ? "rotate-180" : "")}
        />
      </button>

      {open &&
        pos &&
        createPortal(
          <div
            ref={panelRef}
            id={uid}
            role="listbox"
            style={{ position: "fixed", left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.max }}
            className="select-pop z-[200] overflow-y-auto overscroll-contain rounded-xl border border-white/12 bg-[#1a1a1a] p-1.5 text-sm text-white shadow-[0_18px_50px_rgba(0,0,0,.55)]"
          >
            {items.map((it, k) => {
              if (it.kind === "group") {
                return (
                  <div
                    key={"g" + k}
                    className="px-3 pb-1 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40 first:pt-1.5"
                  >
                    {it.label}
                  </div>
                );
              }
              optionIndex += 1;
              const idx = optionIndex;
              const isSel = it.value === current;
              const isActive = idx === active;
              return (
                <div
                  key={"o" + k}
                  role="option"
                  aria-selected={isSel}
                  aria-disabled={it.disabled || undefined}
                  data-active={isActive}
                  onMouseEnter={() => !it.disabled && setActive(idx)}
                  onClick={() => !it.disabled && choose(it.value)}
                  className={
                    "flex items-center justify-between gap-3 rounded-lg px-3 py-2 transition-colors " +
                    (it.disabled
                      ? "cursor-not-allowed text-white/25"
                      : "cursor-pointer " +
                        (isActive ? "bg-white/[0.08] " : "") +
                        (isSel ? "text-white" : it.value === "" ? "text-white/55" : "text-white/85"))
                  }
                >
                  <span className="min-w-0 break-words">{it.label}</span>
                  {isSel && it.value !== "" && <Check className="h-4 w-4 shrink-0 text-[#E5312A]" />}
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
});

export default Select;
