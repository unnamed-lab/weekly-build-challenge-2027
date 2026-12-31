"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface CursorIdentity {
  name: string;
  color: string;
  textOnColor: string;
}

/** Figma multiplayer vibe: each visitor gets a name + colour for the session. */
const IDENTITIES: CursorIdentity[] = [
  { name: "Kemi", color: "#FF6A00", textOnColor: "#131310" },
  { name: "Ada", color: "#2B4BFF", textOnColor: "#FFFFFF" },
  { name: "Tunde", color: "#B8F169", textOnColor: "#131310" },
  { name: "Zainab", color: "#F06BD8", textOnColor: "#131310" },
  { name: "Emeka", color: "#FF6A00", textOnColor: "#131310" },
  { name: "Funmi", color: "#2B4BFF", textOnColor: "#FFFFFF" },
  { name: "Ibrahim", color: "#B8F169", textOnColor: "#131310" },
  { name: "Ngozi", color: "#F06BD8", textOnColor: "#131310" },
];

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], select, label, summary, [data-cursor-hover]";

let cachedIdentity: CursorIdentity | null | undefined;

/**
 * Session identity (name + colour), resolved once on the client via
 * useSyncExternalStore so SSR/hydration agree on `null` first, then the
 * client pick. Null when the custom cursor is disabled (touch / reduced motion).
 */
function getIdentitySnapshot(): CursorIdentity | null {
  if (cachedIdentity !== undefined) return cachedIdentity;
  const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  cachedIdentity =
    finePointer.matches && !reducedMotion.matches
      ? IDENTITIES[Math.floor(Math.random() * IDENTITIES.length)]
      : null;
  return cachedIdentity;
}

function getIdentityServerSnapshot(): CursorIdentity | null {
  return null;
}

function subscribeNoop(): () => void {
  return () => {};
}

/**
 * Figma-style multiplayer cursor: a chunky coloured arrow with a name flag
 * that glides after the pointer, grows over interactive elements and presses
 * on click. Only on fine pointers without reduced-motion; text fields keep
 * the native I-beam. Renders nothing until enabled after mount.
 */
export function FigmaCursor() {
  const identity = useSyncExternalStore(
    subscribeNoop,
    getIdentitySnapshot,
    getIdentityServerSnapshot,
  );
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!identity) return;
    document.documentElement.classList.add("custom-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let raf = 0;
    let shown = false;

    const loop = () => {
      current.x += (target.x - current.x) * 0.35;
      current.y += (target.y - current.y) * 0.35;
      const el = wrapRef.current;
      if (el) {
        el.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!shown) {
        shown = true;
        current.x = target.x;
        current.y = target.y;
        setVisible(true);
      }
      const el = event.target as HTMLElement | null;
      setHovering(Boolean(el?.closest?.(INTERACTIVE_SELECTOR)));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => {
      if (shown) setVisible(true);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [identity]);

  if (!identity) return null;

  const scale = pressed ? 0.82 : hovering ? 1.3 : 1;
  const rotate = pressed ? -10 : 0;

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 150ms ease" }}
    >
      <div
        className="relative"
        style={{
          transform: `scale(${scale}) rotate(${rotate}deg)`,
          transition: "transform 160ms cubic-bezier(0.34, 1.56, 0.64, 1)",
          transformOrigin: "4px 4px",
        }}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
          style={{ filter: "drop-shadow(2px 2px 0 rgba(19,19,16,0.9))" }}
        >
          <path
            d="M5 2.5 L19.5 11.5 L12 13.2 L9.2 20.5 Z"
            fill={identity.color}
            stroke="#131310"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className="absolute top-[15px] left-[14px] font-mono text-[10px] leading-none font-bold whitespace-nowrap"
          style={{
            background: identity.color,
            color: identity.textOnColor,
            border: "2px solid #131310",
            borderRadius: 999,
            padding: "3px 7px",
            boxShadow: "2px 2px 0 #131310",
            transform: "rotate(-3deg)",
          }}
        >
          {identity.name}
        </span>
      </div>
    </div>
  );
}
