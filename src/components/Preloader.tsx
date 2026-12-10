import { useEffect, useState } from "react";

export default function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const reveal = window.setTimeout(() => {
      try { sessionStorage.setItem("intro-seen", "1"); } catch { /* The site remains usable without storage. */ }
      onReveal();
      setLeaving(true);
    }, 350);
    const done = window.setTimeout(onDone, 850);
    return () => { window.clearTimeout(reveal); window.clearTimeout(done); };
    // Only run on initial mount; callback identities need not restart the intro.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <div className={`intro-curtain ${leaving ? "is-leaving" : ""}`} aria-hidden="true">
    <span className="mono">Mattia Aron Greco <span>— Videomaker</span></span>
  </div>;
}
