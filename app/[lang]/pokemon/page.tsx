import PokemonCard from "@/app/components/PokemonCard";
import { getTypesByPokemon } from "@/app/lib/pokemonTypes";
import { getDisplayNames } from "@/app/lib/pokemonNames";
import { getRouteContext } from "@/app/i18n/routeContext";
import RandomButton from "./RandomButton";
import Search from "./Search";
import TypeFilter from "./TypeFilter";
import Pagination from "./Pagination";
import { filterByType } from "./filterByType";

type PokemonListResponse = {
    results: {
        name: string
        url: string
    }[]
}

const PAGE_SIZE = 24;

export default async function PokemonPage({ searchParams }: { searchParams: Promise<{ q?: string, type?: string, page?: string }> }) {
    const { messages, language } = await getRouteContext();
    const { q, type, page: pageParam } = await searchParams;
    const [res, typesByPokemon, names] = await Promise.all([
        fetch("https://pokeapi.co/api/v2/pokemon?limit=100000"),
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

    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE)); // max(1, (1351/24=57)) => max(1,57)
    const page = Math.min(Math.max(1, Math.floor(Number(pageParam)) || 1), totalPages);
    const visible = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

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
                    visible.map(({ id, name }) => (
                        <li key={id}>
                            <PokemonCard id={id} name={name} types={typesByPokemon?.get(name)} />
                        </li>
                    ))
                )}
            </ul>
            <Pagination page={page} totalPages={totalPages} q={q} type={type} />
        </div>
    )
}
