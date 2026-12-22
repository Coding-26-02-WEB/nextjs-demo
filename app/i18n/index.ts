import "server-only";

import { de } from "./de";
import { en } from "./en";
import { ja } from "./ja";
import { defaultLanguage, languageConfig, supportedLanguages, type Language, type Locale } from "./locales";

export type { Locale } from "./locales";
export type MessageCatalog = typeof en;

const catalogs = {
    en,
    de,
    ja,
} satisfies Record<Language, MessageCatalog>;

const catalogsByLocale = new Map<Locale, MessageCatalog>(
    supportedLanguages.map((language) => [languageConfig[language].locale, catalogs[language]]),
);

export const defaultLocale: Locale = languageConfig[defaultLanguage].locale;

export function getMessages(locale: Locale = defaultLocale): MessageCatalog {
    return catalogsByLocale.get(locale) ?? catalogs[defaultLanguage];
}
