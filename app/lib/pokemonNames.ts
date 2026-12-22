import { cacheLife } from "next/cache";
import { cache } from "react";
import { supportedLanguages, type Language } from "@/app/i18n/locales";

type NameTranslation = {
    name: string | null;
    language: { name: string };
};

type NameData = {
    pokemon: {
        id: number;
        is_default: boolean;
        pokemonspecy: { names: NameTranslation[] } | null;
        pokemonforms: { names: NameTranslation[] }[];
    }[];
    type: { name: string; names: NameTranslation[] }[];
};

// Fetch the names in one request so lists and search can use the same translations.
const displayNamesQuery = `
    query DisplayNames($languages: [String!]!) {
        pokemon {
            id
            is_default
            pokemonspecy {
                names: pokemonspeciesnames(where: {language: {name: {_in: $languages}}}) {
                    name
                    language { name }
                }
            }
            pokemonforms(where: {is_default: {_eq: true}}) {
                names: pokemonformnames(where: {language: {name: {_in: $languages}}}) {
                    name: pokemon_name
                    language { name }
                }
            }
        }
        type {
            name
            names: typenames(where: {language: {name: {_in: $languages}}}) {
                name
                language { name }
            }
        }
    }
`;

async function loadNameData() {
    "use cache";
    cacheLife("days");

    const response = await fetch("https://graphql.pokeapi.co/v1beta2", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            query: displayNamesQuery,
            variables: { languages: [...new Set([...supportedLanguages, "en"])] },
        }),
        signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error("Unable to load PokéAPI names.");

    const { data, errors }: { data?: NameData; errors?: unknown[] } = await response.json();
    if (!data || errors?.length) throw new Error("Unable to load PokéAPI names.");

    return {
        pokemon: new Map(data.pokemon.map((entry) => [
            entry.id,
            entry.is_default ? entry.pokemonspecy?.names : entry.pokemonforms[0]?.names,
        ])),
        types: new Map(data.type.map((entry) => [entry.name, entry.names])),
    };
}

export const getDisplayNames = cache(async (language: Language) => {
    const names = await loadNameData().catch(() => undefined);

    function resolve(translations: NameTranslation[] | undefined, apiName: string) {
        const localized = translations?.find((translation) => translation.language.name === language)?.name;
        const english = translations?.find((translation) => translation.language.name === "en")?.name;
        return localized?.trim() || english?.trim() || apiName;
    }

    return {
        pokemon: (id: string | number | null, apiName: string) => resolve(id == null ? undefined : names?.pokemon.get(Number(id)), apiName),
        type: (apiName: string) => resolve(names?.types.get(apiName), apiName),
    };
});
