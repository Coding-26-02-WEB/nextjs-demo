import PokemonCard from "@/app/components/PokemonCard";
import { getTypesByPokemon } from "@/app/lib/pokemonTypes";
import RandomButton from "./RandomButton";
import Search from "./Search";

type PokemonListResponse = {
    results: {
        name: string
        url: string
    }[]
}

export default async function PokemonPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { q } = await searchParams;
    const [res, typesByPokemon] = await Promise.all([
        fetch("https://pokeapi.co/api/v2/pokemon?limit=150"),
        getTypesByPokemon().catch(() => undefined),
    ]);
    const { results }: PokemonListResponse = await res.json();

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
