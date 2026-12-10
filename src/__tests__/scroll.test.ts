// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
vi.mock("lenis", () => ({ default: class {} }));
vi.mock("gsap", () => ({ default: { registerPlugin: vi.fn(), ticker: { add: vi.fn(), lagSmoothing: vi.fn() } } }));
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: {} }));
import { scrollToTarget } from "../lib/scroll";

afterEach(() => { document.body.innerHTML = ""; vi.restoreAllMocks(); });
it("usa lo scroll nativo quando Lenis non è disponibile", () => {
  window.matchMedia = vi.fn().mockReturnValue({ matches: false });
  const target = document.createElement("section"); target.id = "contatti";
  target.scrollIntoView = vi.fn(); document.body.append(target);
  scrollToTarget("#contatti");
  expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
});
it("rispetta il movimento ridotto nella navigazione nativa", () => {
  window.matchMedia = vi.fn().mockReturnValue({ matches: true });
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  scrollToTarget(0);
  expect(scroll).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
});
