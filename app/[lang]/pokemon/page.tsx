import PokemonCard from "@/app/components/PokemonCard";
import { getTypesByPokemon } from "@/app/lib/pokemonTypes";
import { getDisplayNames } from "@/app/lib/pokemonNames";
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
    const [res, typesByPokemon, names] = await Promise.all([
        fetch("https://pokeapi.co/api/v2/pokemon?limit=150"),
        getTypesByPokemon().catch(() => undefined),
        getDisplayNames(language),
    ]);
    const { results }: PokemonListResponse = await res.json();

    const query = q?.trim().toLowerCase() ?? "";
    const list = (await filterByType(results, type))
        .map((pokemon) => ({ ...pokemon, id: pokemon.url.split("/").filter(Boolean).pop() ?? pokemon.name }))
        .filter(({ id, name }) =>
            name.toLowerCase().includes(query) || names.pokemon(id, name).toLowerCase().includes(query)
        );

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
                    list.map(({ id, name }) => (
                        <li key={id}>
                            <PokemonCard id={id} name={name} types={typesByPokemon?.get(name)} />
                        </li>
                    ))
                )}
            </ul>
        </div>
    )
}
