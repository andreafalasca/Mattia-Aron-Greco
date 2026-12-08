import { useEffect, useRef } from "react";
import { getLenis, gsap } from "../lib/scroll";
import { projects } from "../data";

export default function ProjectModal({
  id,
  onNavigate,
  onClose,
}: {
  id: string;
  onNavigate: (id: string) => void;
  onClose: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const idx = projects.findIndex((p) => p.id === id);
  const project = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];

  // open
  useEffect(() => {
    getLenis()?.stop();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" }
      );
      gsap.fromTo(
        ".pm-video",
        { scale: 1.35 },
        { scale: 1, duration: 1.8, ease: "expo.out", delay: 0.35 }
      );
    }, root);
    return () => {
      ctx.revert();
      getLenis()?.start();
    };
  }, []);

  // content transition when switching project
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pm-in",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.07, delay: 0.5 }
      );
    }, root);
    return () => ctx.revert();
  }, [id]);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    gsap.to(root.current, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.9,
      ease: "expo.inOut",
      onComplete: onClose,
    });
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") onNavigate(next.id);
      if (e.key === "ArrowLeft") onNavigate(prev.id);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      data-lenis-prevent
      className="fixed inset-0 z-[120] overflow-y-auto bg-ink text-bone md:overflow-hidden"
      style={{ clipPath: "inset(100% 0% 0% 0%)" }}
    >
      <div className="grid min-h-full grid-cols-1 md:h-full md:grid-cols-12">
        <div className="relative h-[46svh] overflow-hidden md:col-span-8 md:h-full">
          <video
            key={project.id}
            className="pm-video h-full w-full object-cover"
            src={project.video}
            poster={project.poster}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />
          <p className="mono absolute bottom-5 left-5 flex items-center gap-2 md:bottom-8 md:left-10">
            <span className="rec-dot inline-block h-2 w-2 rounded-full bg-flame" /> Anteprima
          </p>
        </div>

        <div className="flex flex-col justify-between gap-12 px-5 pb-8 pt-8 md:col-span-4 md:px-10 md:pb-10 md:pt-24">
          <div key={project.id}>
            <p className="pm-in mono mb-6 text-flame">
              {project.index} / 0{projects.length} — {project.year}
            </p>
            <h3 className="pm-in font-display text-[clamp(2.6rem,5vw,5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">
              {project.title}
            </h3>
            <p className="pm-in mt-6 text-lg leading-relaxed text-bone/75">{project.desc}</p>

            <dl className="pm-in mt-10 divide-y divide-bone/15 border-y border-bone/15">
              {[
                ["Categoria", project.category],
                ["Luogo", project.place],
                ["Ruolo", project.role],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 py-3">
                  <dt className="mono text-stone">{k}</dt>
                  <dd className="col-span-2 text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="pm-in flex items-center justify-between gap-4">
            <div className="flex gap-3">
              <button
                onClick={() => onNavigate(prev.id)}
                className="mono grid h-12 w-12 place-items-center rounded-full border border-bone/30 transition-colors hover:bg-bone hover:text-ink"
                aria-label="Progetto precedente"
              >
                ←
              </button>
              <button
                onClick={() => onNavigate(next.id)}
                className="mono grid h-12 w-12 place-items-center rounded-full border border-bone/30 transition-colors hover:bg-bone hover:text-ink"
                aria-label="Progetto successivo"
              >
                →
              </button>
            </div>
            <p className="mono hidden text-stone sm:block">
              Prossimo — <span className="text-bone">{next.title}</span>
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={close}
        className="mono fixed right-5 top-5 z-10 flex items-center gap-3 rounded-full bg-bone px-5 py-3 font-medium text-ink transition-colors hover:bg-flame md:right-10 md:top-6"
      >
        Chiudi <span className="text-base leading-none">✕</span>
      </button>
    </div>
  );
}
