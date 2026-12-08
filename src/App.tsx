import { useEffect, useState } from "react";
import { getLenis, initScroll, ScrollTrigger } from "./lib/scroll";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Header from "./components/Header";
import PortfolioSite from "./components/PortfolioSite";

export default function App() {
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const lenis = initScroll();
    lenis.stop();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);
  useEffect(() => {
    if (!ready) return;
    getLenis()?.start();
    const timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => clearTimeout(timer);
  }, [ready]);
  return <><div className="grain" aria-hidden /><Cursor />{!loaded && <Preloader onReveal={() => setReady(true)} onDone={() => setLoaded(true)} />}<Header visible={ready} /><PortfolioSite ready={ready} /></>;
}
