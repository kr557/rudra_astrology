"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

/** The dot that follows the mouse; styles are in styles/mousecursor.css. */
export default function Cursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursor.current!;
    const text = label.current!;
    gsap.set(el, { x: -window.innerWidth, y: -window.innerHeight });
    const moveX = gsap.quickTo(el, "x", { duration: 0.7, ease: "expo.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.7, ease: "expo.out" });
    let state = "";
    let visible = false;

    const onMove = (e: MouseEvent) => {
      if (visible) {
        moveX(e.clientX);
        moveY(e.clientY);
      } else {
        moveX(e.clientX, e.clientX);
        moveY(e.clientY, e.clientY);
        visible = true;
      }
      el.classList.add("-visible");
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element;
      el.classList.toggle("-pointer", !!target.closest("a,input,textarea,button"));

      const next = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (next !== state) {
        if (state) el.classList.remove(state);
        if (next) el.classList.add(next);
        state = next;
      }

      const words = target.closest<HTMLElement>("[data-cursor-text]")?.dataset.cursorText;
      if (words) text.textContent = words;
      el.classList.toggle("-text", !!words);
    };
    const onDown = () => el.classList.add("-active");
    const onUp = () => el.classList.remove("-active");
    const onLeave = () => {
      el.classList.remove("-visible");
      visible = false;
    };

    const root = document.documentElement;
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    root.addEventListener("mouseleave", onLeave);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="cb-cursor" ref={cursor} aria-hidden="true">
      <div className="cb-cursor-text" ref={label} />
    </div>
  );
}
