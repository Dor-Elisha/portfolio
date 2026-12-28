import en from "../../content/en/ui.json";
import type { Locale } from "./i18n";

export type UiText = typeof en;

const dictionaries: Record<Locale, UiText> = { en };

export function getUi(locale: Locale): UiText {
  return dictionaries[locale];
}
