import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";

export default function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const circle = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = wrap.current!;
    const c = circle.current!;
    const l = label.current!;

    gsap.set(w, { xPercent: 0, opacity: 0 });
    const xTo = gsap.quickTo(w, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(w, "y", { duration: 0.35, ease: "power3" });

    let activated = false;
    const move = (e: MouseEvent) => {
      if (!activated) {
        gsap.set(w, { x: e.clientX, y: e.clientY });
        document.documentElement.classList.add("has-cursor");
        activated = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target instanceof Element ? e.target : null;
      const native = !!target?.closest("dialog[open], input, textarea, select, [contenteditable=true]");
      gsap.to(w, { opacity: native ? 0 : 1, duration: 0.15, overwrite: "auto" });
    };

    const set = (size: number, text: string, filled: boolean) => {
      l.textContent = text;
      c.classList.toggle("cursor-interactive", filled);
      c.classList.toggle("cursor-default", !filled);
      gsap.to(c, { width: size, height: size, duration: 0.5, ease: "expo.out" });
      gsap.to(l, { opacity: text ? 1 : 0, duration: 0.3 });
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest("[data-cursor]") as HTMLElement | null;
      if (labelled) return set(92, labelled.dataset.cursor || "", true);
      if (t.closest("a, button, label, summary, [role=button]")) return set(32, "", true);
      set(14, "", false);
    };

    const out = (e: MouseEvent) => {
      if (!e.relatedTarget) gsap.to(w, { opacity: 0, duration: 0.3 });
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout", out);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout", out);
    };
  }, []);

  return (
    <div ref={wrap} className="pointer-events-none fixed left-0 top-0 z-[10000] opacity-0">
      <div
        ref={circle}
        className="-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full cursor-default"
        style={{ width: 14, height: 14 }}
      >
        <span ref={label} className="mono text-ink opacity-0 font-medium" />
      </div>
    </div>
  );
}
