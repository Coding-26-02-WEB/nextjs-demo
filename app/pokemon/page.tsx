import Link from "next/link";
import { Suspense } from "react";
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
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=150");
    const { results }: PokemonListResponse = await res.json();

    const list = results.filter(pokemon => 
        pokemon.name.toLowerCase().includes((q?.toLowerCase() ?? ""))
    )

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">Pokemon</h2>
            <Suspense fallback={<input type="search" placeholder="Suche Pokemon..." className="w-full max-w-xs rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm" />}>
                <Search />
            </Suspense>
            <RandomButton />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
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
        </div>
    )
}