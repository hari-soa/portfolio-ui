import { useEffect, useRef, useState } from "react";
import {
  CURSOR_BODY,
  CURSOR_BODY_DEFAULT,
  CURSOR_BODY_HIDDEN,
  CURSOR_BODY_INTERACTIVE,
  CURSOR_BODY_PRESSED,
  CURSOR_RING,
  CURSOR_RING_HIDDEN,
  CURSOR_RING_VISIBLE,
  CURSOR_STAR,
  CURSOR_STAR_ACTIVE,
  CURSOR_STAR_IDLE,
  CURSOR_WRAPPER,
} from "../../styles/CursorStyles";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const ACTIVE_BODY_CLASS = "custom-cursor-active";
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label, select, input[type="file"], input[type="checkbox"]';
const TEXT_SELECTOR = 'input:not([type="file"]):not([type="checkbox"]), textarea';
const FOLLOW_SPEED = 0.22;

const CURSOR_STATES = {
  DEFAULT: "default",
  INTERACTIVE: "interactive",
  PRESSED: "pressed",
  HIDDEN: "hidden",
};

const BODY_CLASS_BY_STATE = {
  [CURSOR_STATES.DEFAULT]: CURSOR_BODY_DEFAULT,
  [CURSOR_STATES.INTERACTIVE]: CURSOR_BODY_INTERACTIVE,
  [CURSOR_STATES.PRESSED]: CURSOR_BODY_PRESSED,
  [CURSOR_STATES.HIDDEN]: CURSOR_BODY_HIDDEN,
};

const isCursorEnabled = () => window.matchMedia(FINE_POINTER_QUERY).matches;

export const CustomCursor = () => {
  const wrapperRef = useRef(null);
  const [cursorState, setCursorState] = useState(CURSOR_STATES.HIDDEN);
  const [isEnabled] = useState(isCursorEnabled);

  useEffect(() => {
    if (!isEnabled) return undefined;

    document.body.classList.add(ACTIVE_BODY_CLASS);
    const reducesMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let frameId = 0;

    const render = () => {
      const follow = reducesMotion ? 1 : FOLLOW_SPEED;
      current.x += (target.x - current.x) * follow;
      current.y += (target.y - current.y) * follow;
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }
      frameId = requestAnimationFrame(render);
    };
    frameId = requestAnimationFrame(render);

    const handleMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      const element = event.target;
      if (!(element instanceof Element)) return;

      if (element.closest(TEXT_SELECTOR)) {
        setCursorState(CURSOR_STATES.HIDDEN);
      } else if (element.closest(INTERACTIVE_SELECTOR)) {
        setCursorState(CURSOR_STATES.INTERACTIVE);
      } else {
        setCursorState(CURSOR_STATES.DEFAULT);
      }
    };
    const handleDown = () => setCursorState(CURSOR_STATES.PRESSED);
    const handleUp = (event) => handleMove(event);
    const handleLeave = () => setCursorState(CURSOR_STATES.HIDDEN);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.classList.remove(ACTIVE_BODY_CLASS);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  const isInteractive = cursorState === CURSOR_STATES.INTERACTIVE;

  return (
    <div ref={wrapperRef} aria-hidden="true" className={CURSOR_WRAPPER}>
      <div className={`${CURSOR_BODY} ${BODY_CLASS_BY_STATE[cursorState]}`}>
        <span
          className={`${CURSOR_RING} ${isInteractive ? CURSOR_RING_VISIBLE : CURSOR_RING_HIDDEN}`}
        />
        <svg
          viewBox="0 0 24 24"
          className={`${CURSOR_STAR} ${isInteractive ? CURSOR_STAR_ACTIVE : CURSOR_STAR_IDLE}`}
        >
          <path d="M12 0 C12.9 7.2 16.8 11.1 24 12 C16.8 12.9 12.9 16.8 12 24 C11.1 16.8 7.2 12.9 0 12 C7.2 11.1 11.1 7.2 12 0 Z" />
        </svg>
      </div>
    </div>
  );
};

export default CustomCursor;
