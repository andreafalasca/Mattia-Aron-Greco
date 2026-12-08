import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/scroll";
import { projects, type Project } from "../data";
import { Fade, Lines } from "./ui";

export default function Work({ onOpen }: { onOpen: (id: string) => void }) {
  const list = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, inside: false });

  // floating preview follows the cursor with inertia
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = preview.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 });

    const tick = () => {
      const p = pos.current;
      const dx = p.tx - p.x;
      p.x += dx * 0.12;
      p.y += (p.ty - p.y) * 0.12;
      gsap.set(el, { x: p.x, y: p.y, rotate: Math.max(-8, Math.min(8, dx * 0.06)) });
    };
    const move = (e: MouseEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      if (!pos.current.inside) {
        pos.current.x = e.clientX;
        pos.current.y = e.clientY;
      }
    };
    gsap.ticker.add(tick);
    window.addEventListener("mousemove", move);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("mousemove", move);
    };
  }, []);

  const enter = (i: number) => {
    setHover(i);
    vids.current.forEach((v, idx) => {
      if (!v) return;
      if (idx === i) v.play().catch(() => {});
      else v.pause();
    });
    if (!pos.current.inside) {
      pos.current.inside = true;
      gsap.to(preview.current, { scale: 1, opacity: 1, duration: 0.7, ease: "expo.out", overwrite: "auto" });
    }
  };
  const leave = () => {
    setHover(null);
    pos.current.inside = false;
    gsap.to(preview.current, { scale: 0.6, opacity: 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
  };

  return (
    <section id="work" className="relative bg-ink px-5 pb-32 pt-28 md:px-10 md:pb-48 md:pt-44">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(4.5rem,15vw,15rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.055em]">
            <Lines lines={["Lavori"]} />
          </h2>
          <Fade className="md:max-w-xs md:pb-4">
            <p className="mono mb-3 text-flame">(05) Selezione</p>
            <p className="text-base leading-relaxed text-bone/65">
              Una selezione di film girati tra Lecce, il Salento e dintorni. Passa sopra un titolo per l'anteprima, clicca per entrare.
            </p>
          </Fade>
        </div>

        <div ref={list} className="border-t border-bone/15" onMouseLeave={leave}>
          {projects.map((p: Project, i) => (
            <button
              key={p.id}
              data-cursor="Apri"
              onMouseEnter={() => enter(i)}
              onClick={() => onOpen(p.id)}
              className={`group grid w-full grid-cols-12 items-center gap-x-4 border-b border-bone/15 py-7 text-left transition-opacity duration-500 md:py-10 ${
                hover !== null && hover !== i ? "md:opacity-25" : "opacity-100"
              }`}
            >
              <span className="mono col-span-2 text-stone md:col-span-1">{p.index}</span>
              <span className="col-span-10 font-display text-[clamp(2.2rem,6.2vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] md:col-span-6 md:group-hover:translate-x-6">
                {p.title}
              </span>
              <span className="mono col-span-3 hidden text-stone md:block">{p.category}</span>
              <span className="mono col-span-1 hidden text-right md:block">{p.year}</span>
              <span className="col-span-1 hidden justify-self-end text-3xl transition-transform duration-500 group-hover:-rotate-45 md:block">
                →
              </span>

              {/* mobile thumbnail */}
              <span className="col-span-12 col-start-1 mt-5 block md:hidden">
                <span className="relative block aspect-video overflow-hidden rounded-lg">
                  <img src={p.poster} alt={p.title} className="h-full w-full object-cover" loading="lazy" />
                </span>
                <span className="mono mt-3 flex justify-between text-stone">
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* floating video preview (desktop pointers only) */}
      <div
        ref={preview}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden aspect-[4/3] w-[clamp(280px,26vw,460px)] overflow-hidden rounded-md shadow-2xl shadow-black/50 [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{ opacity: 0 }}
      >
        {projects.map((p, i) => (
          <video
            key={p.id}
            ref={(el) => {
              vids.current[i] = el;
            }}
            src={p.video}
            poster={p.poster}
            muted
            loop
            playsInline
            preload="metadata"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              hover === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
