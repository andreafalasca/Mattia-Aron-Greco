import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { media } from "../data";

export default function Expand() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
        },
      });
      tl.fromTo(
        ".ex-clip",
        { clipPath: "inset(24% 33% 24% 33% round 28px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 },
        0
      )
        .fromTo(".ex-video", { scale: 1.55 }, { scale: 1, duration: 1 }, 0)
        .fromTo(".ex-word", { scale: 1, opacity: 1 }, { scale: 1.5, opacity: 0, duration: 0.7 }, 0)
        .fromTo(".ex-tag", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0)
        .fromTo(".ex-text", { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.4 }, 0.65);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-ink">
      {/* outlined word behind the clip */}
      <div className="ex-word absolute inset-0 flex items-center justify-center">
        <span className="outline-text select-none font-display text-[26vw] font-extrabold uppercase leading-none tracking-[-0.06em] text-bone/40">
          Salento
        </span>
      </div>

      <div className="ex-clip absolute inset-0 overflow-hidden" style={{ clipPath: "inset(24% 33% 24% 33% round 28px)" }}>
        <video
          className="ex-video h-full w-full object-cover"
          src={media.costa.video}
          poster={media.costa.poster}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/30" />
      </div>

      <p className="ex-tag mono absolute left-5 top-24 md:left-10 md:top-28">(Il mio set)</p>
      <p className="ex-tag mono absolute bottom-6 right-5 md:bottom-8 md:right-10">40.3515° N / 18.1750° E</p>

      <div className="ex-text pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center opacity-0">
        <p className="mono mb-6">Girato nel tacco d'Italia</p>
        <h2 className="font-display text-[clamp(3rem,10.5vw,11rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.05em]">
          Il Salento
          <br />
          <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-flame">è il mio set</span>
        </h2>
      </div>
    </section>
  );
}
