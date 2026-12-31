import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const css = readFileSync(
  path.join(process.cwd(), "src/app/globals.css"),
  "utf8",
);

/** The hex tokens of the first block with this selector. Print's `:root` comes later. */
function palette(selector: string) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`globals.css has no ${selector} block`);
  const block = css.slice(start, css.indexOf("}", start));
  return new Map(
    [...block.matchAll(/--([\w-]+):\s*(#[\da-f]{6});/gi)].map(
      ([, name, hex]) => [name, hex],
    ),
  );
}

/** WCAG 2 relative luminance. */
function luminance(hex: string) {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(one: string, other: string) {
  const [dark, light] = [luminance(one), luminance(other)].sort(
    (a, b) => a - b,
  );
  return (light + 0.05) / (dark + 0.05);
}

const pairs = [
  ["ink", "canvas"],
  ["ink", "surface"],
  ["muted", "canvas"],
  ["muted", "surface"],
  ["accent", "canvas"],
  ["accent", "surface"],
  ["figure", "canvas"],
  ["figure", "surface"],
  ["on-gold", "gold"],
  ["on-gold", "gold-hover"],
  ["on-gold", "gold-press"],
  ["ink", "line"],
  ["on-accent", "accent"],
] as const;

test("contrast matches the WCAG reference values", () => {
  expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
  expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
});

describe.each([
  ["light", ":root"],
  ["dark", ".dark"],
])("%s theme", (_theme, selector) => {
  // The dark block only overrides, so it inherits whatever it leaves out.
  const tokens = new Map([...palette(":root"), ...palette(selector)]);

  test.each(pairs)("%s is readable on %s", (text, background) => {
    const [textHex, backgroundHex] = [text, background].map((name) => {
      const hex = tokens.get(name);
      if (!hex) throw new Error(`--${name} is missing from ${selector}`);
      return hex;
    });
    expect(contrast(textHex, backgroundHex)).toBeGreaterThanOrEqual(4.5);
  });
});
