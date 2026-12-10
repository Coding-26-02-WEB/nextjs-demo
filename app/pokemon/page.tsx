import Link from "next/link";
import RandomButton from "./RandomButton";
import Search from "./Search";
import { Suspense } from "react";

type PokemonListResponse = {
    results: {
        name: string
        url: string
    }[]
}

export default async function PokemonPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {

    

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">Pokemon</h2>
            <Search />
            <RandomButton />
            <Suspense fallback={<p>Lade Pokemon...</p>}>
                <PokemonList searchParams={searchParams} />
            </Suspense>
        </div>
    )
}

async function PokemonList({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { q } = await searchParams;
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=150");
    await new Promise((r) => setTimeout(r, 2000))
    const { results }: PokemonListResponse = await res.json();

    const list = results.filter(pokemon => 
        pokemon.name.toLowerCase().includes((q?.toLowerCase() ?? ""))
    )

    return <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.map((pokemon) => {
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
}