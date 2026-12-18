import "server-only";

import { en } from "./en";

export type MessageCatalog = typeof en;

const catalogs = {
    "en-US": en,
} satisfies Record<string, MessageCatalog>;

export type Locale = keyof typeof catalogs;

export const defaultLocale: Locale = "en-US";

export function getMessages(locale: Locale = defaultLocale): MessageCatalog {
    return catalogs[locale];
}
