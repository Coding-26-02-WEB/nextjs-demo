import Link from "next/link";
import { notFound } from "next/navigation";

type TypeResponse = {
    pokemon: {
        pokemon: {
            name: string
            url: string
        }
    }[]
}

type PokemonLink = {
    id: string
    name: string
}

function toPokemonLinks(entries: TypeResponse["pokemon"]): PokemonLink[] {
    return entries.map((entry) => {     
        const id = entry.pokemon.url.split("/").at(-2);
        if (!id) throw new Error(`Invalid pokemon URL: ${entry.pokemon.url}`);
        return { id, name: entry.pokemon.name };
    });
}

export default async function TypePage({ params }: PageProps<"/types/[name]">) {
    const { name } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/type/${name}`);
    if (!res.ok) {
        notFound();
    }
    const data: TypeResponse = await res.json();
    const list = toPokemonLinks(data.pokemon);

    return (
        <div className="p-6 flex flex-col gap-3">
            <Link href="/types" className="text-sm underline underline-offset-4">
                Alle Typen
            </Link>
            <h2 className="mb-4 text-2xl font-bold capitalize">{name}</h2>
            {list.length === 0 && <p>Keine Pokemon mit diesem Typ.</p>}
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.map((pokemon) => (
                    <li
                        key={pokemon.id}
                        className="rounded-lg border border-gray-200 text-center capitalize shadow-sm transition hover:shadow-md"
                    >
                        <Link href={`/pokemon/${pokemon.id}`} className="block p-4">
                            <span className="block text-sm text-gray-500">#{pokemon.id}</span>
                            {pokemon.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
