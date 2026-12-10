import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";

export default function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("intro-seen") === "1"; } catch { /* Storage may be unavailable. */ }
    if (reduced || seen) {
      const id = window.setTimeout(() => { onReveal(); onDone(); }, 0);
      return () => window.clearTimeout(id);
    }
    const obj = { v: 0 };
    let revealed = false;
    let finished = false;
    const reveal = () => { if (!revealed) { revealed = true; onReveal(); } };
    const finish = () => {
      if (finished) return;
      finished = true;
      reveal();
      try { sessionStorage.setItem("intro-seen", "1"); } catch { /* Intro still works without storage. */ }
      onDone();
    };
    // If animation is interrupted or stalled, the site must not remain blocked.
    const fallback = window.setTimeout(finish, 6000);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });
      tl.fromTo(
        ".pl-line",
        { yPercent: 110 },
        { yPercent: 0, duration: 0.75, ease: "expo.out", stagger: 0.12 },
        0.1
      )
        .fromTo(".pl-fade", { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.1 }, 0.2)
        .to(
          obj,
          {
            v: 100,
            duration: 1.25,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter.current) counter.current.textContent = String(Math.round(obj.v)).padStart(3, "0");
              if (bar.current) bar.current.style.transform = `scaleX(${obj.v / 100})`;
            },
          },
          0
        )
        .to(".pl-line", { yPercent: -110, duration: 0.45, ease: "expo.in", stagger: 0.06 }, "+=0.05")
        .to(".pl-fade", { opacity: 0, duration: 0.4 }, "<")
        .call(reveal, [], "-=0.1")
        .to(root.current, { yPercent: -100, duration: 0.65, ease: "expo.inOut" }, "<");
    }, root);
    return () => { window.clearTimeout(fallback); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[150] flex flex-col justify-between bg-ink px-5 py-6 text-bone md:px-10 md:py-8"
    >
      <div className="flex items-start justify-between">
        <p className="pl-fade mono">
          Mattia Aron Greco
          <br />
          <span className="text-stone">Videomaker — Lecce</span>
        </p>
        <p className="pl-fade mono text-right">
          <span className="rec-dot mr-2 inline-block h-2 w-2 rounded-full bg-flame" />
          Caricamento
        </p>
      </div>

      <div className="text-center">
        <div className="overflow-hidden pb-2">
          <div className="pl-line font-serif text-[clamp(3rem,11vw,10rem)] italic leading-[0.95]">Sto girando…</div>
        </div>
      </div>

      <div>
        <div className="mb-4 flex items-end justify-between">
          <span className="pl-fade mono text-stone">40.3515° N — 18.1750° E</span>
          <span
            ref={counter}
            className="font-display text-[clamp(5rem,18vw,16rem)] font-extrabold leading-[0.78] tracking-[-0.06em] tabular-nums"
          >
            000
          </span>
        </div>
        <div className="h-px w-full bg-bone/15">
          <div ref={bar} className="h-full origin-left bg-flame" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </div>
  );
}
