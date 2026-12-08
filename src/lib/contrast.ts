/** The header must stay light when the mobile menu covers the page. */
export function isLightSectionAtHeader(top: number, bottom: number, headerY: number, menuOpen: boolean): boolean {
  return !menuOpen && top <= headerY && bottom > headerY;
}
