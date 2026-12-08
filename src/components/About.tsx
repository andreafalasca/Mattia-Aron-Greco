import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { Fade, Lines } from "./ui";
const portrait = "https://images.pexels.com/videos/35612190/cameraman-wers-35612190.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=1100";

const stats = [
  { v: "4K", l: "Standard di consegna" },
  { v: "24p", l: "Look da cinema" },
  { v: "∞", l: "Pasticciotti & caffè" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ab-img",
        { yPercent: -10, scale: 1.2 },
        {
          yPercent: 10,
          scale: 1.2,
          ease: "none",
          scrollTrigger: { trigger: ".ab-frame", start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="relative bg-bone px-5 py-28 text-ink md:px-10 md:py-48">
      <div className="mx-auto grid max-w-[1600px] gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <Fade>
            <div className="ab-frame relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink">
              <img src={portrait} alt="Immagine di esempio di un videomaker" className="ab-img h-full w-full object-cover" />
              <p className="mono absolute left-4 top-4 text-bone">(Mattia)</p>
              <p className="mono absolute bottom-4 left-4 text-bone/80">Lecce — Golden hour</p>
            </div>
          </Fade>
        </div>

        <div className="flex flex-col justify-between md:col-span-6 md:col-start-7">
          <div>
            <p className="mono mb-8 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-flame" />
              </span>
              Disponibile per nuovi progetti
            </p>

            <h2 className="font-display text-[clamp(2.8rem,6.4vw,7rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.05em]">
              <Lines
                lines={[
                  "Un occhio",
                  "sul Salento,",
                  <span key="s" className="font-serif font-normal normal-case italic tracking-[-0.03em] text-flame">
                    un cuore da regista
                  </span>,
                ]}
              />
            </h2>

            <Fade className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-ink/75" delay={0.1}>
              <p>
                Sono <strong className="font-semibold text-ink">Mattia Aaron Greco</strong>, videomaker di Lecce. Giro, monto e coloro
                i miei film da solo o con una piccola squadra: così tra chi pensa l'idea e chi la gira non c'è nessuna distanza.
              </p>
              <p>
                Mi piace la luce vera, il suono del posto e le persone che dimenticano la camera. Che sia un brand, un
                matrimonio sul mare o un concerto in piazza, cerco sempre il momento in cui la scena diventa storia.
              </p>
            </Fade>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-4 border-t border-ink/20 pt-6 md:mt-24">
            {stats.map((s) => (
              <Fade key={s.v}>
                <p className="font-display text-[clamp(2.4rem,5vw,5rem)] font-extrabold leading-none tracking-[-0.05em]">{s.v}</p>
                <p className="mono mt-3 text-ink/60">{s.l}</p>
              </Fade>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
