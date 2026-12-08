import { useEffect, useRef } from "react";
import { gsap, scrollToTarget } from "../lib/scroll";
import { media } from "../data";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const tc = useRef<HTMLSpanElement>(null);

  // initial hidden state + scroll-linked effects
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".h-line", { yPercent: 115 });
      gsap.set(".h-fade", { opacity: 0, y: 24 });
      gsap.set(".h-wrap", { scale: 1.3 });

      gsap.to(".h-video", {
        scale: 1.2,
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".h-content", {
        yPercent: -14,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // intro animation
  useEffect(() => {
    if (!ready) return;
    const tl = gsap.timeline();
    tl.to(".h-wrap", { scale: 1, duration: 2.4, ease: "expo.out" }, 0)
      .to(".h-line", { yPercent: 0, duration: 1.5, ease: "expo.out", stagger: 0.12 }, 0.15)
      .to(".h-fade", { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.08 }, 0.7);
    return () => {
      tl.kill();
    };
  }, [ready]);

  // timecode
  useEffect(() => {
    const tick = () => {
      const t = performance.now() / 1000;
      const h = Math.floor(t / 3600);
      const m = Math.floor((t % 3600) / 60);
      const s = Math.floor(t % 60);
      const f = Math.floor((t * 24) % 24);
      if (tc.current) tc.current.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink"
    >
      <div className="h-wrap absolute inset-0">
        <video
          className="h-video h-full w-full object-cover"
          src={media.hero.video}
          poster={media.hero.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-ink/45" />

      <div className="h-content absolute inset-0 flex flex-col justify-end px-5 pb-20 md:px-10 md:pb-24">
        <div className="h-fade absolute right-5 top-24 max-w-[15rem] text-right md:right-10 md:top-28 md:max-w-xs">
          <p className="text-[0.95rem] leading-snug text-bone/90 md:text-base">
            Videomaker &amp; filmmaker.
            <br />
            <span className="text-bone/60">Base a Lecce, storie in tutta Italia.</span>
          </p>
        </div>

        <h1
          className="font-display font-extrabold uppercase leading-[0.8] tracking-[-0.05em] text-bone"
          style={{ fontSize: "min(17vw, 26svh)" }}
        >
          <span className="block overflow-hidden pb-[0.05em] pt-[0.03em]">
            <span className="h-line block">Mattia</span>
          </span>
          <span className="block overflow-hidden pb-[0.05em]">
            <span className="h-line block pl-[0.55em] font-serif text-[1.12em] font-normal normal-case italic leading-[0.72] tracking-[-0.03em] text-flame">
              Aaron
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.05em]">
            <span className="h-line block">Greco</span>
          </span>
        </h1>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-5 text-bone md:px-10 md:pb-7">
        <p className="h-fade mono flex items-center gap-2">
          <span className="rec-dot inline-block h-2 w-2 rounded-full bg-flame" />
          REC <span ref={tc} className="tabular-nums text-bone/70">00:00:00:00</span>
        </p>
        <p className="h-fade mono hidden text-bone/70 md:block">Videomaker · Drone · Color · Storytelling</p>
        <button
          onClick={() => scrollToTarget("#work")}
          className="h-fade mono flex items-center gap-3"
        >
          Scorri
          <span className="relative block h-9 w-px overflow-hidden bg-bone/30">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[drop_1.8s_ease-in-out_infinite] bg-bone" />
          </span>
        </button>
      </div>

      <style>{`@keyframes drop{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
