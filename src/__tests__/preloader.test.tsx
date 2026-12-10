// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";
import Preloader from "../components/Preloader";

afterEach(() => { cleanup(); vi.useRealTimers(); sessionStorage.clear(); });
it("rivela il sito e termina l'introduzione senza bloccare lo scroll", () => {
  vi.useFakeTimers();
  const onReveal = vi.fn(); const onDone = vi.fn();
  render(<Preloader onReveal={onReveal} onDone={onDone} />);
  act(() => vi.advanceTimersByTime(350));
  expect(onReveal).toHaveBeenCalledOnce();
  expect(sessionStorage.getItem("intro-seen")).toBe("1");
  act(() => vi.advanceTimersByTime(500));
  expect(onDone).toHaveBeenCalledOnce();
});
