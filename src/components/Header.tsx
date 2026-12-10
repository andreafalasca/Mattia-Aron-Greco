import { useEffect, useRef, useState } from "react";
import { getLenis, scrollToTarget } from "../lib/scroll";
import { isLightSectionAtHeader } from "../lib/contrast";

const links = [
  { label: "Lavori", href: "#lavori" },
  { label: "Servizi", href: "#servizi" },
  { label: "Chi sono", href: "#chi-sono" },
  { label: "Contatti", href: "#contatti" },
];

export default function Header({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);
  const [onLight, setOnLight] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobileNav = useRef<HTMLElement>(null);

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else if (visible) lenis?.start();
    return () => { if (visible) lenis?.start(); };
  }, [open, visible]);

  useEffect(() => {
    if (!open) return;
    mobileNav.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
      if (event.key === "Tab") {
        const items: HTMLElement[] = [menuButton.current, ...Array.from(mobileNav.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])].filter((item): item is HTMLButtonElement | HTMLAnchorElement => item !== null);
        const index = items.indexOf(document.activeElement as HTMLElement);
        if (event.shiftKey && index === 0) { event.preventDefault(); items[items.length - 1]?.focus(); }
        else if (!event.shiftKey && index === 0) { event.preventDefault(); items[1]?.focus(); }
        else if (!event.shiftKey && index === items.length - 1) { event.preventDefault(); items[0]?.focus(); }
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    if (desktop.addEventListener) desktop.addEventListener("change", onResize);
    else desktop.addListener(onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (desktop.removeEventListener) desktop.removeEventListener("change", onResize);
      else desktop.removeListener(onResize);
    };
  }, [open]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = document.getElementById("contatti");
      const brand = headerRef.current?.querySelector<HTMLElement>(".header-brand");
      if (!section || !brand) { setOnLight(false); return; }
      const sectionRect = section.getBoundingClientRect();
      const brandRect = brand.getBoundingClientRect();
      setOnLight(isLightSectionAtHeader(sectionRect.top, sectionRect.bottom, brandRect.top + brandRect.height / 2, open));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); if (frame) cancelAnimationFrame(frame); };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    getLenis()?.start();
    window.requestAnimationFrame(() => scrollToTarget(href));
  };

  return <>
    <header ref={headerRef} inert={!visible} aria-hidden={!visible} className={`site-header ${visible ? "is-visible" : ""} ${onLight ? "is-on-light" : ""}`}>
      <a href="#top" tabIndex={visible ? undefined : -1} className="header-brand" onClick={e => { e.preventDefault(); go("#top"); }}>MATTIA<br /><span>ARON GRECO</span></a>
      <nav className="desktop-nav" aria-label="Navigazione principale">{links.map(link => <a key={link.href} href={link.href} tabIndex={visible ? undefined : -1} onClick={e => { e.preventDefault(); go(link.href); }}>{link.label}</a>)}</nav>
      <div className="header-actions"><a href="#contatti" tabIndex={visible ? undefined : -1} className="header-quote" onClick={e => { e.preventDefault(); go("#contatti"); }}>Preventivo ↗</a><button ref={menuButton} tabIndex={visible ? undefined : -1} type="button" className={`header-menu ${open ? "is-open" : ""}`} onClick={() => setOpen(value => !value)} aria-controls="mobile-nav" aria-label={open ? "Chiudi menu" : "Apri menu"} aria-expanded={open}><span></span><span></span></button></div>
    </header>
    <div id="mobile-nav" className={`mobile-menu ${open ? "is-open" : ""}`} inert={!open} aria-hidden={!open}>
      <p className="mono mobile-menu-label">Videomaker — Lecce, Italia</p><nav ref={mobileNav} aria-label="Navigazione mobile">{links.map((link, i) => <a key={link.href} href={link.href} onClick={e => { e.preventDefault(); go(link.href); }}><span className="mono">0{i + 1}</span>{link.label}<span aria-hidden>↗</span></a>)}</nav><p className="mono mobile-menu-footer">Mattia Aron Greco © {new Date().getFullYear()}</p>
    </div>
  </>;
}
