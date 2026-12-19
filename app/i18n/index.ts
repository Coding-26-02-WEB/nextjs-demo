import "server-only";

import { de } from "./de";
import { en } from "./en";
import { localeByLanguage, type Locale } from "./locales";

export type { Locale } from "./locales";
export type MessageCatalog = typeof en;

const catalogs = {
    [localeByLanguage.en]: en,
    [localeByLanguage.de]: de,
} satisfies Record<Locale, MessageCatalog>;

export const defaultLocale: Locale = localeByLanguage.en;

export function getMessages(locale: Locale = defaultLocale): MessageCatalog {
    return typeof locale === "string" && Object.hasOwn(catalogs, locale)
        ? catalogs[locale]
        : catalogs[defaultLocale];
}
