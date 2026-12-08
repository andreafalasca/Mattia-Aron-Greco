const words = ["Video", "Drone 4K", "Montaggio", "Color grading", "Storytelling", "Salento"];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <div key={w} className="flex items-center">
          <span
            className={`px-6 text-[clamp(3rem,8vw,8rem)] leading-none md:px-10 ${
              i % 2 === 0
                ? "font-display font-extrabold uppercase tracking-[-0.04em]"
                : "font-serif italic tracking-[-0.02em]"
            }`}
          >
            {w}
          </span>
          <span className="text-[clamp(1.5rem,3vw,3rem)]">✦</span>
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="overflow-hidden border-y border-ink bg-flame py-5 text-ink md:py-7" aria-hidden>
      <div className="marquee-track flex">
        <Row />
        <Row />
      </div>
    </section>
  );
}
