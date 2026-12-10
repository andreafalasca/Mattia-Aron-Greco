// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";
import Preloader from "../components/Preloader";
vi.mock("../lib/scroll", () => {
  const timeline = { fromTo() { return this; }, to() { return this; }, call() { return this; } };
  return { gsap: { context: (fn: () => void) => { fn(); return { revert() {} }; }, timeline: () => timeline } };
});
afterEach(() => { cleanup(); vi.useRealTimers(); sessionStorage.clear(); });
it("sblocca il sito se l'animazione di introduzione si interrompe", () => {
  vi.useFakeTimers();
  window.matchMedia = vi.fn().mockReturnValue({ matches: false });
  const reveal = vi.fn(); const done = vi.fn();
  render(<Preloader onReveal={reveal} onDone={done} />);
  act(() => vi.advanceTimersByTime(6000));
  expect(reveal).toHaveBeenCalledOnce(); expect(done).toHaveBeenCalledOnce();
  expect(sessionStorage.getItem("intro-seen")).toBe("1");
});
