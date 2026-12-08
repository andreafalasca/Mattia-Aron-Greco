import { useEffect, useState } from "react";
import { getLenis, initScroll, ScrollTrigger } from "./lib/scroll";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Header from "./components/Header";
import PortfolioSite from "./components/PortfolioSite";
import PrivacyCenter, { readMediaPreference, saveMediaPreference } from "./components/PrivacyCenter";

function skipIntro() {
  try { return sessionStorage.getItem("intro-seen") === "1" || window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  catch { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
}

export default function App() {
  const [ready, setReady] = useState(skipIntro);
  const [loaded, setLoaded] = useState(skipIntro);
  const [media, setMedia] = useState<boolean | null>(readMediaPreference);
  const [privacyView, setPrivacyView] = useState<"privacy" | "cookies" | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const chooseMedia = (allowed: boolean) => { saveMediaPreference(allowed); setMedia(allowed); setSettingsOpen(false); };
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const lenis = initScroll();
    if (!ready) lenis.stop();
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
  return <><div className="grain" aria-hidden /><Cursor />{!loaded && <Preloader onReveal={() => setReady(true)} onDone={() => setLoaded(true)} />}<Header visible={ready} /><PortfolioSite ready={ready} allowMedia={media === true} openPrivacy={() => setPrivacyView("privacy")} openCookies={() => setPrivacyView("cookies")} openSettings={() => setSettingsOpen(true)} /><PrivacyCenter media={media} onChoose={chooseMedia} view={privacyView} onCloseView={() => setPrivacyView(null)} openView={setPrivacyView} settingsOpen={settingsOpen} onCloseSettings={() => setSettingsOpen(false)} /></>;
}
