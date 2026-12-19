export const languageConfig = {
    en: { locale: "en-US", label: "English" },
    de: { locale: "de-DE", label: "Deutsch" },
} as const satisfies Record<string, { locale: string; label: string }>;

export type Language = keyof typeof languageConfig;
export type Locale = (typeof languageConfig)[Language]["locale"];

export const supportedLanguages: readonly Language[] = Object.keys(languageConfig) as Language[];
export const defaultLanguage: Language = "en";
