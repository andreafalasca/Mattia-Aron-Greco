import { describe, expect, it } from "vitest";
import { isLightSectionAtHeader } from "../lib/contrast";

describe("contrasto intestazione", () => {
  it("usa testo scuro solo quando il centro del logo è sulla sezione chiara", () => {
    expect(isLightSectionAtHeader(200, 1000, 30, false)).toBe(false);
    expect(isLightSectionAtHeader(0, 1000, 30, false)).toBe(true);
    expect(isLightSectionAtHeader(-900, 20, 30, false)).toBe(false);
    expect(isLightSectionAtHeader(30, 1000, 30, false)).toBe(true);
    expect(isLightSectionAtHeader(-900, 30, 30, false)).toBe(false);
  });
  it("mantiene testo chiaro se il menu mobile è aperto", () => {
    expect(isLightSectionAtHeader(0, 1000, 30, true)).toBe(false);
  });
});
