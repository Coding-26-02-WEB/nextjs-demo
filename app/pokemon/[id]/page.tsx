import Link from "next/link";
import { notFound } from "next/navigation";
import ShinyToggle from "./ShinyToggle";
import teamStore from "@/app/team/teamStore";

type Pokemon = {
    name: string
    types: {
        type: {
            name: string
        }
    }[]
    sprites: {
        front_default: string
        front_shiny: string
    }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const pokemon: Pokemon = await res.json();

    return {
        title: `#${id} ${pokemon.name}`
    }
}

export default async function PokemonDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) {
        notFound();
    }
    const pokemon: Pokemon = await res.json();

    async function addToTeam(name: string) {
        "use server";
        teamStore.push(name);
    }

    return (
        <section className="mx-auto mt-10 w-72 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-lg">
            <div className="mb-4 flex justify-center rounded-xl bg-gray-100">
                {pokemon.sprites.front_default && (
                    <ShinyToggle
                        normal={pokemon.sprites.front_default}
                        shiny={pokemon.sprites.front_shiny}
                        name={pokemon.name}
                    />
                )}
            </div>
            <p className="text-sm text-gray-500">#{id}</p>
            <h3 className="mb-3 text-2xl font-bold capitalize text-gray-900">{pokemon.name}</h3>
            <form action={addToTeam.bind(null, pokemon.name)} className="mb-4">
                <button
                    type="submit"
                    className="w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                >
                    Add to team
                </button>
            </form>
            <ul className="flex justify-center gap-2">
                {pokemon.types.map(({ type }) => (
                    <li key={type.name}>
                        <Link
                            href={`/types/${type.name}`}
                            className="block rounded-full bg-gray-800 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-gray-600"
                        >
                            {type.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}