import Link from "next/link";
import { notFound } from "next/navigation";

type PokemonType = {
    name: string
    pokemon: {
        pokemon: {
            name: string
            url: string
        }
    }[]
}

export default async function TypeDetailPage({ params }: { params: Promise<{ name: string }> }) {
    const { name } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/type/${name}`);
    if (!res.ok) {
        notFound();
    }
    const type: PokemonType = await res.json();

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold capitalize">{type.name}</h2>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {type.pokemon.map(({ pokemon }) => {
                    const id = pokemon.url.split("/").filter(Boolean).pop();

                    return (
                        <li
                            key={id}
                            className="rounded-lg border border-gray-200 p-4 text-center capitalize shadow-sm transition hover:shadow-md"
                        >
                            <Link href={`/pokemon/${id}`}>
                                <span className="block text-sm text-gray-500">#{id}</span>
                                {pokemon.name}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}
