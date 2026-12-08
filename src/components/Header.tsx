import { useEffect, useState } from "react";
import { getLenis, scrollToTarget } from "../lib/scroll";
import { RollText, useLecceTime } from "./ui";

const links = [
  { label: "Lavori", href: "#lavori" },
  { label: "Servizi", href: "#servizi" },
  { label: "Chi sono", href: "#chi-sono" },
  { label: "Contatti", href: "#contatti" },
];

export default function Header({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);
  const time = useLecceTime(true);

  useEffect(() => {
    const l = getLenis();
    if (!l) return;
    if (open) l.stop();
    else if (visible) l.start();
  }, [open, visible]);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => scrollToTarget(href), open ? 350 : 0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[95] flex items-start justify-between px-5 py-5 text-white mix-blend-difference transition-all duration-1000 md:px-10 md:py-6 ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go("#top");
          }}
          className="font-display text-[1.05rem] font-bold leading-[0.95] tracking-tight"
        >
          MATTIA
          <br />
          <span className="opacity-60">ARON GRECO</span>
        </a>

        <p className="mono hidden pt-1 text-center md:block">
          Lecce, IT
          <br />
          <span className="tabular-nums opacity-70">{time}</span>
        </p>

        <nav className="hidden items-center gap-8 pt-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                go(l.href);
              }}
              className="mono roll-hover"
            >
              <RollText>{l.label}</RollText>
            </a>
          ))}
        </nav>

        <div className="header-actions"><a href="#contatti" className="header-quote" onClick={(e) => { e.preventDefault(); go("#contatti"); }}>Preventivo</a><button className="header-menu md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Chiudi menu" : "Apri menu"} aria-expanded={open}><span>{open ? "×" : "☰"}</span></button></div>
      </header>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-[90] flex flex-col justify-end bg-ink px-5 pb-10 text-bone transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden"
        style={{ clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
      >
        <nav className="flex flex-col gap-2">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                go(l.href);
              }}
              className="font-display text-[15vw] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]"
            >
              <span className="mono mr-3 align-top text-stone">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <p className="mono mt-8 text-stone">Lecce, IT — {time}</p>
      </div>
    </>
  );
}
