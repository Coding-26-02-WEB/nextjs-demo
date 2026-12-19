export const localeByLanguage = {
    en: "en-US",
    de: "de-DE",
} as const;

export type Locale = (typeof localeByLanguage)[keyof typeof localeByLanguage];
