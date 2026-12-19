import type { localeByLanguage } from "@/app/i18n/locales";

type Language = keyof typeof localeByLanguage;

export function getRoutes(language?: Language) {
    const prefix = language ? `/${language}` : "";
    const pokemon = `${prefix}/pokemon`;
    const types = `${prefix}/types`;

    return {
        home: prefix || "/",
        pokemon,
        pokemonDetail: (id: string | number) => `${pokemon}/${encodeURIComponent(id)}`,
        types,
        typeDetail: (id: string) => `${types}/${encodeURIComponent(id)}`,
        team: `${prefix}/team`,
        profile: `${prefix}/profile`,
        signIn: `${prefix}/auth/sign-in`,
        signUp: `${prefix}/auth/sign-up`,
    };
}

export const routes = getRoutes();

export function withSearchParams(pathname: string, searchParams: URLSearchParams): string {
    const query = searchParams.toString();
    return query ? `${pathname}?${query}` : pathname;
}
