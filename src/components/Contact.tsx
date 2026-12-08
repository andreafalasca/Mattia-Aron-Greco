import { scrollToTarget } from "../lib/scroll";
import { Fade, Lines, Magnetic, RollText, useLecceTime } from "./ui";

const EMAIL = "ciao@mattiaaarongreco.it";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Vimeo", href: "https://vimeo.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
];

export default function Contact() {
  const time = useLecceTime(true);

  return (
    <section id="contact" className="relative overflow-hidden bg-flame px-5 pb-6 pt-28 text-ink md:px-10 md:pb-8 md:pt-44">
      <div className="mx-auto max-w-[1600px]">
        <p className="mono mb-10 md:mb-16">(Contatti)</p>

        <h2 className="font-display text-[clamp(2.9rem,13vw,14rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.055em]">
          <Lines
            lines={[
              "Hai un'idea?",
              <span key="g" className="font-serif font-normal normal-case italic tracking-[-0.035em]">
                Giriamola.
              </span>,
            ]}
          />
        </h2>

        <div className="mt-16 flex flex-col items-start justify-between gap-12 md:mt-28 md:flex-row md:items-end">
          <Fade>
            <p className="mono mb-4">Scrivimi</p>
            <a
              href={`mailto:${EMAIL}`}
              className="link-sweep break-all font-display text-[clamp(1.5rem,3.6vw,3.8rem)] font-semibold tracking-[-0.04em]"
            >
              {EMAIL}
            </a>
          </Fade>

          <Magnetic>
            <a
              href={`mailto:${EMAIL}?subject=Nuovo%20progetto`}
              className="roll-hover mono grid h-36 w-36 place-items-center rounded-full bg-ink text-center text-bone transition-transform duration-500 hover:scale-105 md:h-48 md:w-48"
            >
              <span className="text-[0.8rem]">
                <RollText>Parliamone</RollText> ↗
              </span>
            </a>
          </Magnetic>
        </div>

        <div className="mt-24 grid gap-8 border-t border-ink/30 pt-6 md:mt-40 md:grid-cols-4">
          <div>
            <p className="mono mb-2 opacity-60">Base</p>
            <p className="text-sm">Lecce, Puglia — Italia</p>
          </div>
          <div>
            <p className="mono mb-2 opacity-60">Ora a Lecce</p>
            <p className="mono tabular-nums">{time}</p>
          </div>
          <div>
            <p className="mono mb-2 opacity-60">Social</p>
            <ul className="flex gap-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-sweep text-sm">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <button onClick={() => scrollToTarget(0)} className="roll-hover mono">
              <RollText>Torna su</RollText> ↑
            </button>
          </div>
        </div>

        <p className="mono mt-12 flex flex-col justify-between gap-2 opacity-60 md:flex-row">
          <span>© 2026 Mattia Aaron Greco — Tutti i diritti riservati</span>
          <span>Fatto con cura in Salento</span>
        </p>
      </div>
    </section>
  );
}
