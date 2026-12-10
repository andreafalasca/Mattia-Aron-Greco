import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../lib/scroll";

const pictures = [
  "https://images.pexels.com/videos/6056199/city-at-night-city-background-city-of-london-england-6056199.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
  "https://images.pexels.com/videos/7818021/blaze-blazing-brandy-chef-7818021.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
  "https://images.pexels.com/videos/3403280/free-video-3403280.jpg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
  "https://images.pexels.com/videos/10234380/beach-cliff-drone-ocean-10234380.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
  "https://images.pexels.com/videos/39204687/pexels-photo-39204687.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
  "https://images.pexels.com/videos/35612190/cameraman-wers-35612190.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
];
const projects = pictures.map((image, i) => ({ image, n: String(i + 1).padStart(2, "0"), category: `Servizio 0${i % 3 + 1}`, title: `Progetto di esempio ${String(i + 1).padStart(2, "0")}${i === 2 ? " · verticale" : ""}` }));
const descriptions = ["Spazio per descrivere il servizio: cosa comprende, a chi è rivolto e come si svolge il lavoro. Il testo va concordato con Mattia.", "Spazio per descrivere il secondo servizio. Ogni scheda può avere un'immagine o un video rappresentativo e un elenco di informazioni aggiuntive.", "Spazio per descrivere il terzo servizio. Se i servizi sono più o meno di tre basta aggiungere o togliere voci nel file di configurazione."];

const aboutStatement = "Sono Mattia Aron Greco, videomaker a Lecce. Trasformo idee, luoghi e persone in immagini in movimento.";

function AnimatedStatement() {
  return <h2 className="about-text scroll-statement" aria-label={aboutStatement}>
    {aboutStatement.split(" ").map((word, wordIndex) => <span className="statement-word" aria-hidden="true" key={`${wordIndex}-${word}`}>
      {Array.from(word).map((letter, letterIndex) => <span className="statement-letter" key={letterIndex}>{letter}</span>)}{wordIndex < aboutStatement.split(" ").length - 1 ? " " : ""}
    </span>)}
  </h2>;
}

function Choices({ title, name, values, initial, selected, onSelect }: { title: string; name: string; values: string[]; initial?: string; selected?: string; onSelect?: (value: string) => void }) {
  return <fieldset className="choice-group"><legend>{title}</legend><div className="flex flex-wrap gap-2">{values.map(value => <label key={value}><input type="radio" name={name} value={value} {...(selected !== undefined ? { checked: value === selected, onChange: () => onSelect?.(value) } : { defaultChecked: value === initial })} /><span>{value}</span></label>)}</div></fieldset>;
}

function PreviewDialog({ title, image, category, onClose }: { title: string; image?: string; category?: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const dialog = ref.current; if (dialog && !dialog.open) dialog.showModal(); return () => { if (dialog?.open) dialog.close(); }; }, []);
  return <dialog ref={ref} className="preview-dialog" aria-labelledby="preview-title" data-lenis-prevent onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}><button type="button" className="preview-close" onClick={onClose} aria-label="Chiudi anteprima">×</button>{image && <img src={image} alt="" />}<div className="preview-content">{category && <p className="mono text-flame">{category} · Cliente</p>}<h2 id="preview-title">{title}</h2><p>{category ? "Progetto segnaposto: il video e i dettagli saranno disponibili prossimamente." : "Il video dello showreel non è ancora disponibile."}</p></div></dialog>;
}

export default function PortfolioSite({ ready, allowMedia, openPrivacy, openCookies, openSettings }: { ready: boolean; allowMedia: boolean; openPrivacy: () => void; openCookies: () => void; openSettings: () => void }) {
  const [filter, setFilter] = useState("Tutti");
  const [view, setView] = useState<"gallery" | "grid">("gallery");
  const [open, setOpen] = useState<number | null>(0);
  const [project, setProject] = useState<(typeof projects)[number] | null>(null);
  const [showreel, setShowreel] = useState(false);
  const [timing, setTiming] = useState("Da definire");
  const [service, setService] = useState("");
  const [contactMethod, setContactMethod] = useState("Email");
  const [formOpen, setFormOpen] = useState(false);
  const phoneRequired = contactMethod === "Telefono" || contactMethod === "WhatsApp";
  const mainRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);
  useEffect(() => {
    const video = videoRef.current;
    if (!allowMedia) { setPlaying(false); setVideoAvailable(true); return; }
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [allowMedia]);
  useEffect(() => { const id = requestAnimationFrame(() => ScrollTrigger.refresh()); return () => cancelAnimationFrame(id); }, [filter, open, timing, view, formOpen]);
  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else { video.pause(); setPlaying(false); }
  };
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".site-section .site-inner > .mono, .section-intro, .about-layout, .contact-layout > div, .service-list, .site-footer nav").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 35 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 92%", once: true } });
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const statement = mainRef.current?.querySelector<HTMLElement>(".scroll-statement");
      if (!statement) return;
      gsap.to(statement.querySelectorAll(".statement-letter"), {
        color: "#f4511e", stagger: 0.025, ease: "none",
        scrollTrigger: { trigger: statement, start: "top 85%", end: "bottom 35%", scrub: true },
      });
    });
    return () => media.revert();
  }, []);
  return <main ref={mainRef}>
    <section id="top" className="hero-site relative flex min-h-[100svh] items-end overflow-hidden bg-ink px-5 pb-24 pt-36 md:px-10 md:pb-28">
      {allowMedia && <video ref={videoRef} className="hero-background absolute inset-0 h-full w-full object-cover" src="https://videos.pexels.com/video-files/40556614/17329979_3840_2160_60fps.mp4" poster="https://images.pexels.com/videos/33780469/william-purgert-2-33780469.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600" muted loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setVideoAvailable(false); }} aria-hidden="true" />}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/50" />
      <div className={`hero-content relative mx-auto w-full max-w-[1600px] ${ready ? "is-ready" : ""}`}>
        <div className="hero-kicker mono"><span>Videomaker indipendente</span><span>Lecce, Italia</span></div>
        <div className="hero-main"><div><p className="hero-intro mono">Storie vere, immagini in movimento</p><h1>Mattia Aron<br /><em>Greco</em></h1></div>
        <div className="hero-side"><p>Immagini in movimento che raccontano storie, luoghi e persone.</p><a className="hero-link" href="#lavori">Esplora i lavori <span aria-hidden="true">↘</span></a><button type="button" className="hero-showreel" onClick={() => setShowreel(true)}>▶ &nbsp; Guarda lo showreel <span>— prossimamente</span></button></div></div>
      </div><div className="hero-bottom-bar mono absolute bottom-6 left-5 right-5 flex justify-between text-bone/50 md:left-10 md:right-10"><span>Scorri per esplorare ↓</span>{allowMedia && videoAvailable && <button type="button" className="hero-motion" onClick={toggleVideo} aria-label={playing ? "Metti in pausa il video di sfondo" : "Riproduci il video di sfondo"}>{playing ? "Ⅱ" : "▶"} <span>{playing ? "Pausa" : "Riproduci"} video</span></button>}<span>© {new Date().getFullYear()}</span></div>
    </section>
    <section id="lavori" className="site-section works-section bg-ink text-bone"><div className="site-inner"><p className="mono mb-8 text-flame">(01) — Portfolio</p><div className="section-intro"><h2 className="site-title">Lavori<br /><em>selezionati</em></h2><p>Una selezione di immagini e progetti. I lavori di Mattia saranno disponibili prossimamente.</p></div><div className="filter-row">{["Tutti", "Servizio 01", "Servizio 02", "Servizio 03"].map(item => <button key={item} className={filter === item ? "selected" : ""} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}</div><div className="works-view" role="group" aria-label="Vista dei lavori"><span className="mono">Vista</span><button type="button" aria-pressed={view === "gallery"} onClick={() => setView("gallery")}>Galleria</button><button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>Griglia</button></div><div className={`project-grid ${view === "grid" ? "is-grid" : "is-gallery"}`}>{projects.filter(p => filter === "Tutti" || p.category === filter).map(p => <button className="project-card" key={p.n} onClick={() => setProject(p)}><div className="project-thumb">{allowMedia && <img src={p.image} alt="" loading="lazy" />}<span className="project-number">{p.n} / 06</span>{p.n === "03" && <span className="project-vertical">Verticale 9:16</span>}<span className="project-play">↗</span></div><div className="project-caption"><div><h3>{p.title}</h3><p>{p.category} · Cliente</p></div><span>↗</span></div></button>)}</div></div></section>
    <section id="servizi" className="site-section bg-ink text-bone"><div className="site-inner"><p className="mono mb-8 text-flame">(02) — Servizi</p><div className="section-intro"><h2 className="site-title">Cosa<br /><em>posso fare</em></h2><p>Apri un servizio per vedere i dettagli. Non sai quale scegliere? Scrivimi e ne parliamo insieme.</p></div><div className="service-list">{descriptions.map((description, i) => <article key={description}><button className="service-heading" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`service-${i}`}><span className="mono text-stone">0{i + 1}</span><span>Servizio 0{i + 1}</span><span className={`service-plus ${open === i ? "is-open" : ""}`}>{open === i ? "×" : "+"}</span></button><div id={`service-${i}`} hidden={open !== i} className="service-detail"><div><p>{description}</p><div className="service-tags">{[1, 2, 3].map(n => <span key={n}>Dettaglio {n}</span>)}</div><a className="site-button light-button" href="#contatti" onClick={() => setService(`Servizio 0${i + 1}`)}>Richiedi questo servizio ↗</a></div>{allowMedia ? <img src={pictures[[0, 1, 3][i]]} alt={`Immagine rappresentativa: Servizio 0${i + 1}`} loading="lazy" /> : <div className="media-placeholder" aria-label="Immagine di esempio non attivata" />}</div></article>)}</div></div></section>
    <section id="chi-sono" className="site-section bg-ink text-bone"><div className="site-inner"><p className="mono mb-10 text-flame">(03) — Chi sono</p><div className="about-layout"><div><AnimatedStatement /><div className="about-meta"><div><span>Professione</span><strong>Videomaker</strong></div><div><span>Base</span><strong>Lecce, Italia</strong></div></div><a className="site-button outline-button" href="#contatti">Parliamo del tuo progetto ↗</a></div><figure>{allowMedia ? <img src={pictures[5]} alt="Immagine di esempio di un videomaker" loading="lazy" /> : <div className="media-placeholder portrait-placeholder" aria-label="Immagine di esempio non attivata" />}<figcaption>Foto di esempio — da sostituire con un ritratto di Mattia</figcaption></figure></div></div></section>
    <section id="contatti" className="site-section contact-site bg-bone text-ink"><div className="site-inner"><p className="mono mb-10 text-flame">(04) — Contatti e preventivi</p><div className="contact-layout"><div><h2 className="site-title">Parliamo del<br /><em>tuo progetto</em></h2><p className="contact-lead">Raccontami cosa hai in mente: bastano nome, un contatto e due righe sul progetto. Il resto lo definiamo insieme.</p><p className="contact-notice">Recapiti diretti (email, telefono, WhatsApp, social) non ancora inseriti.</p><p className="mono mt-10">Videomaker — Lecce, Italia</p></div><div className="contact-form-panel"><button className="contact-toggle" type="button" aria-expanded={formOpen} aria-controls="quote-form" onClick={() => setFormOpen(value => !value)}>{formOpen ? "Chiudi il modulo" : "Raccontami il tuo progetto"}<span aria-hidden="true">{formOpen ? "−" : "↗"}</span></button><form id="quote-form" hidden={!formOpen} className="quote-form" onSubmit={e => e.preventDefault()}><p className="form-demo-notice" role="status">Modulo dimostrativo: l’invio non è ancora attivo. Non inserire dati personali. <button type="button" onClick={openPrivacy}>Informativa privacy</button></p><label>Nome e cognome<input name="nome" autoComplete="name" placeholder="Come ti chiami?" required /></label><label>Email<input name="email" type="email" autoComplete="email" placeholder="nome@esempio.it" required /></label><label>Telefono <small>{phoneRequired ? "obbligatorio" : "facoltativo"}</small><input name="telefono" type="tel" autoComplete="tel" inputMode="tel" pattern=".*[0-9].*" title="Inserisci un numero di telefono contenente almeno una cifra." placeholder="+39 ..." required={phoneRequired} aria-describedby="phone-hint" /><span id="phone-hint" className="form-field-hint">{phoneRequired ? `Necessario per essere ricontattato via ${contactMethod}.` : "Facoltativo se preferisci essere ricontattato via email."}</span></label><Choices title="Preferisco essere ricontattato via" name="contatto" values={["Email", "Telefono", "WhatsApp"]} selected={contactMethod} onSelect={setContactMethod} /><Choices title="Che tipo di video ti serve?" name="servizio" values={["Servizio 01", "Servizio 02", "Servizio 03", "Altro / non lo so ancora"]} selected={service} onSelect={setService} /><div onChange={e => { const target = e.target as HTMLInputElement; if (target.name === "quando") setTiming(target.value); }}><Choices title="Quando ti serve?" name="quando" values={["Data precisa", "Periodo", "Da definire"]} initial="Da definire" />{timing === "Data precisa" && <label className="date-field">Data<input type="date" name="data" required /></label>}{timing === "Periodo" && <label className="date-field">Periodo<input name="periodo" placeholder="Indica il periodo" required /></label>}</div><label>Dove si svolge il lavoro <small>facoltativo</small><input name="luogo" placeholder="es. Lecce, o da definire" /></label><label>Racconta il tuo progetto<textarea name="progetto" rows={4} placeholder="Cosa vuoi realizzare? Per chi? Dove verrà usato il video? Hai dei riferimenti?" required /></label><label className="consent-label"><input type="checkbox" required /><span>Acconsento al trattamento dei miei dati per essere ricontattato in merito a questa richiesta.</span></label><button className="site-button dark-button" type="submit" disabled>Invio non ancora disponibile</button><p className="mono">Nessun impegno · Nessun costo per chiedere informazioni</p></form></div></div></div></section>
    <footer className="site-footer"><p className="mono text-stone">Videomaker — Lecce, Italia</p><nav>{[["Lavori", "#lavori"], ["Servizi", "#servizi"], ["Chi sono", "#chi-sono"], ["Contatti", "#contatti"]].map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav><a className="footer-title" href="#top" aria-label="Mattia Aron Greco — torna in cima">Mattia<br />Aron Greco</a><div className="footer-bottom mono"><span>© 2026 Mattia Aron Greco</span><a href="#top">Torna su ↑</a></div><div className="footer-privacy"><button onClick={openPrivacy}>Privacy</button><button onClick={openCookies}>Cookie e dati locali</button><button onClick={openSettings}>Preferenze privacy</button></div></footer>
    {showreel && <PreviewDialog title="Showreel" onClose={() => setShowreel(false)} />}
    {project && <PreviewDialog title={project.title} image={allowMedia ? project.image : undefined} category={project.category} onClose={() => setProject(null)} />}
  </main>;
}
