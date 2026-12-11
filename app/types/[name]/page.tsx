import { notFound } from "next/navigation";
import Link from "next/link";

type PokemonTypeResponse = {
    pokemon: {
        pokemon: {
            name: string
            url: string
        }
    }[]
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }) {
    const { name } = await params;

    return {
        title: `${name}`
    }
}

export default async function PokemonDetailPage({ params }: { params: Promise<{ name: string }> }) {
    const { name } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/type/${encodeURIComponent(name.toLowerCase())}`);

    if (!res.ok) {
        notFound();
    }
    const { pokemon }: PokemonTypeResponse = await res.json();

    if (pokemon.length === 0) {
        notFound();
    }

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">Typen</h2>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {pokemon.map(({ pokemon: pokemonDetails }) => {
                    const id = pokemonDetails.url.split("/").filter(Boolean).pop();

                    return (
                        <li
                            key={id}
                            className="rounded-lg border border-gray-200 p-4 text-center capitalize shadow-sm transition hover:shadow-md"
                        >
                            <Link href={`/pokemon/${id}`}>
                                <span className="block text-sm text-gray-500">#{id}</span>
                                {pokemonDetails.name}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}