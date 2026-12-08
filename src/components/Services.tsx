import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { services } from "../data";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const dist = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
      gsap.to(track.current, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={root} className="relative h-[100svh] overflow-hidden bg-ink">
      <div ref={track} className="flex h-full w-max items-center gap-5 px-5 md:gap-8 md:px-10">
        {/* intro panel */}
        <div className="flex h-[72svh] w-[88vw] shrink-0 flex-col justify-between md:w-[44vw]">
          <p className="mono text-flame">(Servizi) — 05</p>
          <h2 className="font-display text-[clamp(3.2rem,8vw,9rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.05em]">
            Cosa
            <br />
            posso
            <br />
            <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-flame">fare per te</span>
          </h2>
          <p className="mono flex items-center gap-3 text-stone">
            Scorri <span className="text-xl">→</span>
          </p>
        </div>

        {services.map((s) => (
          <article
            key={s.n}
            className="group relative flex h-[72svh] w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-bone/15 bg-bone/[0.03] p-6 transition-colors duration-700 hover:bg-flame hover:text-ink md:w-[30vw] md:min-w-[380px] md:p-8"
          >
            <div className="flex items-start justify-between">
              <span className="mono">{s.n}</span>
              <span className="text-3xl transition-transform duration-500 group-hover:-rotate-45">→</span>
            </div>

            <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.8rem)] font-bold leading-[0.95] tracking-[-0.04em]">
              {s.title}
            </h3>

            <div>
              <p className="mb-6 text-base leading-relaxed opacity-70">{s.desc}</p>
              <ul className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="mono rounded-full border border-current px-3 py-1.5 opacity-80">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <div className="w-[10vw] shrink-0" />
      </div>

      <div className="absolute inset-x-5 bottom-6 h-px bg-bone/15 md:inset-x-10 md:bottom-8">
        <div ref={bar} className="h-full origin-left bg-flame" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
