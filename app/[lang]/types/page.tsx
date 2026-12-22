import Link from "next/link";
import Search from "./Search";
import PokemonTypeIcon from "@/app/components/PokemonTypeIcon";
import { typeBackgroundColors } from "@/app/utils/typeColors";
import { Metadata } from "next";
import { getRouteContext } from "@/app/i18n/routeContext";
import { getDisplayNames } from "@/app/lib/pokemonNames";

type TypeListEntry = {
    name: string
    url: string
}

type TypeListResponse = {
    results: TypeListEntry[]
}

// The /type list itself does not say whether a type has any Pokémon
// (e.g. "stellar" and "unknown" have none). Fetch each type's detail
// and keep only types with at least one Pokémon. On fetch failure the
// type is kept, so a transient PokeAPI error never hides a real type.
async function hasPokemon(type: TypeListEntry): Promise<boolean> {
    try {
        const detail = await fetch(`https://pokeapi.co/api/v2/type/${encodeURIComponent(type.name)}`, {
            next: { revalidate: 3600 },
        })
        if (!detail.ok) return true
        const data = await detail.json()
        return Array.isArray(data.pokemon) && data.pokemon.length > 0
    } catch {
        return true
    }
}

export async function generateMetadata(): Promise<Metadata> {
    const { messages } = await getRouteContext();

    return {
        title: messages.common.types,
        description: messages.types.listDescription,
    };
}

export default async function TypePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { language, messages, routes } = await getRouteContext();
    const { q } = await searchParams;
    const [res, names] = await Promise.all([
        fetch("https://pokeapi.co/api/v2/type", { next: { revalidate: 3600 } }),
        getDisplayNames(language),
    ]);
    const { results }: TypeListResponse = await res.json();

    // Hide types without any Pokémon (e.g. "stellar" and "unknown").
    const withPokemon = await Promise.all(
        results.map(async (type) => ((await hasPokemon(type)) ? type : null)),
    );
    const available = withPokemon.filter(
        (type): type is TypeListEntry => type !== null,
    );

    const query = q?.trim().toLowerCase() ?? "";
    const list = available
        .map((type) => ({ ...type, label: names.type(type.name) }))
        .filter(({ name, label }) => name.toLowerCase().includes(query) || label.toLowerCase().includes(query));

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">{messages.common.types}</h2>
            <Search placeholder={messages.types.searchPlaceholder} />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.map((type) => {
                    const id = type.url.split("/").filter(Boolean).pop() ?? type.name;

                    return (
                        <li key={id}>
                            <Link
                                href={routes.typeDetail(id)}
                                className={`flex h-full flex-col items-center justify-center gap-2 rounded-xl p-4 text-center font-semibold capitalize text-white shadow-sm transition hover:-translate-y-1 hover:shadow-md hover:brightness-110 ${typeBackgroundColors[type.name] ?? "bg-gray-800"}`}
                            >
                                <PokemonTypeIcon type={type.name} size={28} />
                                <span>{type.label}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}
