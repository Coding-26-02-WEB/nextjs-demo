import { cacheLife } from "next/cache";
import PokemonCard from "@/app/components/PokemonCard";
import RandomButton from "./RandomButton";
import Search from "./Search";

type ResourceListResponse = {
    results: {
        name: string
        url: string
    }[]
}

type PokemonTypeResponse = {
    name: string;
    pokemon: { slot: number; pokemon: { name: string } }[];
};

async function getTypesByPokemon() {
    "use cache";
    cacheLife("hours");

    const signal = AbortSignal.timeout(5000);
    const response = await fetch("https://pokeapi.co/api/v2/type?limit=1000", { signal });
    if (!response.ok) throw new Error("Unable to load Pokémon types.");

    const { results }: ResourceListResponse = await response.json();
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

export default async function PokemonPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { q } = await searchParams;
    const [res, typesByPokemon] = await Promise.all([
        fetch("https://pokeapi.co/api/v2/pokemon?limit=150"),
        getTypesByPokemon().catch(() => undefined),
    ]);
    const { results }: ResourceListResponse = await res.json();

    const list = results.filter(pokemon => 
        pokemon.name.toLowerCase().includes((q?.toLowerCase() ?? ""))
    )

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">Pokemon</h2>
            <Search />
            <RandomButton />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.map((pokemon) => {
                    const id = pokemon.url.split("/").filter(Boolean).pop();

                    return (
                        <li key={id}>
                            <PokemonCard id={id!} name={pokemon.name} types={typesByPokemon?.get(pokemon.name)} />
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}
