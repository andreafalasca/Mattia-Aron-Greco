// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import Header from "../components/Header";

vi.mock("../lib/scroll", () => ({ getLenis: () => ({ start() {}, stop() {} }), scrollToTarget: vi.fn() }));
let lightTop = 500;
let lightBottom = 1000;
function rect(top: number, bottom: number): DOMRect { return { x: 0, y: top, top, bottom, left: 0, right: 100, width: 100, height: bottom - top, toJSON: () => ({}) }; }
beforeEach(() => {
  lightTop = 500; lightBottom = 1000;
  window.matchMedia = vi.fn().mockImplementation(() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.id === "contatti") return rect(lightTop, lightBottom);
    if (this.classList.contains("header-brand")) return rect(20, 60);
    return rect(0, 0);
  });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
describe("intestazione", () => {
  it("cambia contrasto mentre si attraversa la sezione contatti", async () => {
    render(<><Header visible /><section id="contatti" /></>);
    const header = screen.getByRole("banner");
    expect(header.classList.contains("is-on-light")).toBe(false);
    lightTop = 0;
    await act(async () => { fireEvent.scroll(window); await new Promise(resolve => setTimeout(resolve, 40)); });
    expect(header.classList.contains("is-on-light")).toBe(true);
    lightBottom = 30;
    await act(async () => { fireEvent.scroll(window); await new Promise(resolve => setTimeout(resolve, 40)); });
    expect(header.classList.contains("is-on-light")).toBe(false);
  });
  it("usa il contrasto scuro quando il menu mobile è aperto su una sezione chiara", () => {
    lightTop = 0;
    render(<><Header visible /><section id="contatti" /></>);
    const header = screen.getByRole("banner");
    expect(header.classList.contains("is-on-light")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Apri menu" }));
    expect(header.classList.contains("is-on-light")).toBe(false);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(header.classList.contains("is-on-light")).toBe(true);
  });
});

it("non rende attiva la navigazione finché l'introduzione è visibile", () => {
  const { container, rerender } = render(<Header visible={false} />);
  const header = container.querySelector("header")!;
  expect(header.getAttribute("aria-hidden")).toBe("true");
  expect(header.querySelector<HTMLAnchorElement>(".header-brand")?.tabIndex).toBe(-1);
  rerender(<Header visible />);
  expect(header.getAttribute("aria-hidden")).toBe("false");
  expect(header.querySelector<HTMLAnchorElement>(".header-brand")?.tabIndex).toBe(0);
});

it("supporta il cambio dimensione anche con le API media query precedenti", () => {
  const addListener = vi.fn(); const removeListener = vi.fn();
  window.matchMedia = vi.fn().mockReturnValue({ matches: false, addListener, removeListener });
  render(<Header visible />);
  fireEvent.click(screen.getByRole("button", { name: "Apri menu" }));
  expect(addListener).toHaveBeenCalledOnce();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(removeListener).toHaveBeenCalledOnce();
});
