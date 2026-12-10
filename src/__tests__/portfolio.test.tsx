// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import PortfolioSite from "../components/PortfolioSite";

vi.mock("../lib/scroll", () => ({
  gsap: { matchMedia: () => ({ add: () => {}, revert: () => {} }), context: () => ({ revert: () => {} }), utils: { toArray: () => [] } },
  ScrollTrigger: { refresh: () => {} },
}));

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation(() => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
});
afterEach(cleanup);

function renderPage() {
  return render(<PortfolioSite ready allowMedia={false} openPrivacy={() => {}} openCookies={() => {}} openSettings={() => {}} />);
}

describe("modulo preventivo", () => {
  it("richiede il telefono solo se il contatto scelto è telefono o WhatsApp", () => {
    renderPage();
    const phone = screen.getByRole("textbox", { name: /telefono/i }) as HTMLInputElement;
    const email = screen.getByRole("textbox", { name: /^email/i }) as HTMLInputElement;
    expect(email.required).toBe(true);
    expect(phone.required).toBe(false);
    expect(phone.closest("label")?.textContent).toContain("facoltativo");
    fireEvent.click(screen.getByRole("radio", { name: "Telefono" }));
    expect(phone.required).toBe(true);
    expect(phone.closest("label")?.textContent).toContain("obbligatorio");
    expect(phone.checkValidity()).toBe(false);
    fireEvent.change(phone, { target: { value: "   " } });
    expect(phone.checkValidity()).toBe(false);
    fireEvent.change(phone, { target: { value: "+39 333 1234567" } });
    expect(phone.checkValidity()).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "WhatsApp" }));
    expect(phone.required).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "Email" }));
    expect(phone.required).toBe(false);
    expect(phone.value).toBe("+39 333 1234567");
  });
  it("preseleziona il servizio dalla relativa scheda e mantiene l'invio disabilitato", () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: /02 Servizio 02/i, expanded: false }));
    fireEvent.click(screen.getByRole("link", { name: /richiedi questo servizio/i }));
    expect((screen.getByRole("radio", { name: "Servizio 02" }) as HTMLInputElement).checked).toBe(true);
    expect((screen.getByRole("button", { name: /invio non ancora disponibile/i }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("mostra il campo aggiuntivo corretto per la data o il periodo", () => {
    renderPage();
    expect(screen.queryByLabelText(/^data$/i)).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Data precisa" }));
    expect((screen.getByLabelText(/^data$/i) as HTMLInputElement).required).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "Periodo" }));
    expect(screen.queryByLabelText(/^data$/i)).toBeNull();
    expect((screen.getByPlaceholderText("Indica il periodo") as HTMLInputElement).required).toBe(true);
  });
  it("non carica immagini o video esterni senza attivazione", () => {
    const { container } = renderPage();
    expect(container.querySelectorAll('img[src^="https://"], video[src^="https://"]').length).toBe(0);
  });
});


describe("testo animato", () => {
  it("mantiene la frase completa e accessibile anche senza animazioni", () => {
    renderPage();
    const heading = screen.getByRole("heading", { name: "Sono Mattia Aron Greco, videomaker a Lecce. Trasformo idee, luoghi e persone in immagini in movimento." });
    expect(heading.textContent).toBe("Sono Mattia Aron Greco, videomaker a Lecce. Trasformo idee, luoghi e persone in immagini in movimento.");
    expect(heading.querySelectorAll(".statement-letter").length).toBeGreaterThan(0);
  });
});


describe("galleria lavori", () => {
  it("mostra tutti i sei progetti sia in galleria che in griglia", () => {
    const { container } = renderPage();
    const gallery = screen.getByRole("button", { name: "Galleria" });
    const grid = screen.getByRole("button", { name: "Griglia" });
    expect(gallery.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getAllByRole("button", { name: /Progetto di esempio/ })).toHaveLength(6);
    expect(screen.queryByRole("button", { name: "Servizio 02", pressed: false })).toBeNull();
    fireEvent.click(grid);
    expect(grid.getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector(".project-grid.is-grid")).toBeTruthy();
    expect(screen.getAllByRole("button", { name: /Progetto di esempio/ })).toHaveLength(6);
    fireEvent.click(gallery);
    expect(container.querySelector(".project-grid.is-gallery")).toBeTruthy();
    expect(screen.getAllByRole("button", { name: /Progetto di esempio/ })).toHaveLength(6);
  });
});

it("filtra per progetto e conserva il filtro cambiando vista", () => {
  renderPage();
  fireEvent.click(screen.getByRole("button", { name: "Progetto 03" }));
  expect(screen.getAllByRole("button", { name: /Progetto di esempio/ })).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Progetto 03", pressed: true })).toBeTruthy();
  expect(screen.getByRole("button", { name: /Progetto di esempio 03/ })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Griglia" }));
  expect(screen.getAllByRole("button", { name: /Progetto di esempio/ })).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Tutti" }));
  expect(screen.getAllByRole("button", { name: /Progetto di esempio/ })).toHaveLength(6);
});


it("non usa una copertina estranea al video di sfondo", () => {
  const { container } = render(<PortfolioSite ready allowMedia openPrivacy={() => {}} openCookies={() => {}} openSettings={() => {}} />);
  const video = container.querySelector(".hero-background") as HTMLVideoElement;
  expect(video).toBeTruthy();
  expect(video.getAttribute("src")).toContain("/40556614/");
  expect(video.hasAttribute("poster")).toBe(false);
});

it("ferma e rimuove il video quando i media esterni vengono disattivati", () => {
  window.matchMedia = vi.fn().mockImplementation(() => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }));
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  const props = { ready: true, openPrivacy: () => {}, openCookies: () => {}, openSettings: () => {} };
  const { container, rerender } = render(<PortfolioSite {...props} allowMedia />);
  expect(play).toHaveBeenCalled();
  rerender(<PortfolioSite {...props} allowMedia={false} />);
  expect(pause).toHaveBeenCalled();
  expect(container.querySelector("video")).toBeNull();
  play.mockRestore(); pause.mockRestore();
});
