// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import PrivacyCenter from "../components/PrivacyCenter";
afterEach(cleanup);
const base = { view: null, onCloseView: vi.fn(), openView: vi.fn(), onCloseSettings: vi.fn() } as const;
it("chiudendo le preferenze già impostate non modifica il consenso", () => {
  const choose = vi.fn(); const close = vi.fn();
  render(<PrivacyCenter {...base} media={true} onChoose={choose} settingsOpen onCloseSettings={close} />);
  fireEvent.click(screen.getByRole("button", { name: "Chiudi preferenze senza modifiche" }));
  expect(choose).not.toHaveBeenCalled(); expect(close).toHaveBeenCalledOnce();
});
it("chiudendo la prima richiesta mantiene i media disattivati", () => {
  const choose = vi.fn();
  render(<PrivacyCenter {...base} media={null} onChoose={choose} settingsOpen={false} />);
  fireEvent.click(screen.getByRole("button", { name: "Chiudi senza attivare contenuti esterni" }));
  expect(choose).toHaveBeenCalledWith(false);
});
