import PokemonCard from "@/app/components/PokemonCard";
import { getTypesByPokemon } from "@/app/lib/pokemonTypes";
import { getRouteContext } from "@/app/i18n/routeContext";
import RandomButton from "./RandomButton";
import Search from "./Search";
import TypeFilter from "./TypeFilter";
import { filterByType } from "./filterByType";

type PokemonListResponse = {
    results: {
        name: string
        url: string
    }[]
}

export default async function PokemonPage({ searchParams }: { searchParams: Promise<{ q?: string, type?: string }> }) {
    const { messages, language } = await getRouteContext();
    const { q, type } = await searchParams;
    const [res, typesByPokemon] = await Promise.all([
        fetch("https://pokeapi.co/api/v2/pokemon?limit=150"),
        getTypesByPokemon().catch(() => undefined),
    ]);
    const { results }: PokemonListResponse = await res.json();

    const list = (await filterByType(results, type)).filter(pokemon =>
        pokemon.name.toLowerCase().includes((q?.toLowerCase() ?? ""))
    )

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">{messages.common.pokemon}</h2>
            <Search
                label={messages.pokemon.searchLabel}
                placeholder={messages.pokemon.searchPlaceholder}
            />
            <TypeFilter activeType={type} q={q} />
            <RandomButton language={language} label={messages.pokemon.random} />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.length === 0 ? (
                    <p className="col-span-full rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
                        {messages.pokemon.noResults}
                    </p>
                ) : (
                    list.map((pokemon) => {
                    const id = pokemon.url.split("/").filter(Boolean).pop();

                    return (
                        <li key={id}>
                            <PokemonCard id={id!} name={pokemon.name} types={typesByPokemon?.get(pokemon.name)} />
                        </li>
                    );
                }))}
            </ul>
        </div>
    )
}
