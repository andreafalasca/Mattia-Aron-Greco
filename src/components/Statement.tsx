import { useEffect, useRef } from "react";
import { gsap, scrollToTarget } from "../lib/scroll";
import { projects } from "../data";
import { Fade, RollText } from "./ui";

type Part = string | { pill: string; poster: string };

const parts: Part[] = [
  "Racconto",
  "storie",
  "in",
  "movimento.",
  { pill: projects[0].video, poster: projects[0].poster },
  "Dal",
  "barocco",
  "leccese",
  { pill: projects[1].video, poster: projects[1].poster },
  "alle",
  "scogliere",
  "del",
  "Salento,",
  "trasformo",
  "luoghi,",
  "persone",
  "e",
  "momenti",
  "in",
  "film",
  "che",
  "restano.",
];

export default function Statement() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".st-word",
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: text.current, start: "top 82%", end: "bottom 50%", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative bg-bone px-5 py-28 text-ink md:px-10 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-10 flex items-center justify-between md:mb-16">
          <p className="mono">(Chi sono — in breve)</p>
          <p className="mono hidden md:block">Lecce — Puglia — Italia</p>
        </div>

        <p
          ref={text}
          className="font-display text-[clamp(2.1rem,6vw,6.4rem)] font-medium leading-[1.04] tracking-[-0.035em]"
        >
          {parts.map((p, i) =>
            typeof p === "string" ? (
              <span key={i} className="st-word inline-block pr-[0.22em]">
                {p}
              </span>
            ) : (
              <span
                key={i}
                className="st-word mr-[0.22em] inline-block h-[0.78em] w-[1.75em] overflow-hidden rounded-full align-[-0.08em]"
              >
                <video
                  className="h-full w-full object-cover"
                  src={p.pill}
                  poster={p.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              </span>
            )
          )}
        </p>

        <Fade className="mt-14 flex flex-col items-start justify-between gap-8 md:mt-24 md:flex-row md:items-end">
          <p className="max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
            Lavoro con una piccola squadra o da solo, sempre con la stessa idea: meno effetti, più emozione. Ogni progetto
            nasce da un sopralluogo, un caffè e una domanda semplice — <em className="font-serif text-xl not-italic md:text-2xl">cosa vuoi che si ricordi?</em>
          </p>
          <button
            onClick={() => scrollToTarget("#about")}
            className="roll-hover mono flex items-center gap-3 border-b border-ink pb-1"
          >
            <RollText>Scopri di più</RollText> ↓
          </button>
        </Fade>
      </div>
    </section>
  );
}
