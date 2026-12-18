import { cacheLife } from "next/cache";

type PokemonTypeResponse = {
    name: string;
    pokemon: { slot: number; pokemon: { name: string } }[];
};

export async function getTypesByPokemon() {
    "use cache";
    cacheLife("hours");

    const signal = AbortSignal.timeout(5000);
    const response = await fetch("https://pokeapi.co/api/v2/type?limit=1000", { signal });
    if (!response.ok) throw new Error("Unable to load Pokémon types.");

    const { results }: { results: { url: string }[] } = await response.json();
    const types = await Promise.all(results.map(async ({ url }): Promise<PokemonTypeResponse> => {
        const response = await fetch(url, { signal });
        if (!response.ok) throw new Error("Unable to load a Pokémon type.");

        return response.json();
    }));

    const typesByPokemon = new Map<string, { name: string; slot: number }[]>();
    for (const { name, pokemon } of types) {
        for (const { slot, pokemon: entry } of pokemon) {
            const assignments = typesByPokemon.get(entry.name) ?? [];
            assignments.push({ name, slot });
            typesByPokemon.set(entry.name, assignments);
        }
    }

    return new Map(Array.from(typesByPokemon, ([pokemon, assignments]) => [
        pokemon,
        assignments.sort((a, b) => a.slot - b.slot).map(({ name }) => name),
    ]));
}
