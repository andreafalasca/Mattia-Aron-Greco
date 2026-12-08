import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let instance: Lenis | null = null;

export function initScroll(): Lenis {
  if (instance) return instance;
  const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  instance = lenis;
  return lenis;
}

export function getLenis() {
  return instance;
}

export function scrollToTarget(target: string | number | HTMLElement) {
  instance?.scrollTo(target, {
    immediate: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    duration: 1.1,
    easing: (t: number) => 1 - Math.pow(1 - t, 4),
  });
}

export { gsap, ScrollTrigger };
