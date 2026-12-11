import Link from "next/link";

export type PokemonType = {
    name: string;
    url: string;
}


export default async function fetchPokemonTypes() {
    const res = await fetch("https://pokeapi.co/api/v2/type");

    if (!res.ok) {
        throw new Error("Failed to fetch Pokemon types");
    }
    const { results }: { results: PokemonType[] } = await res.json();
    return (
        <section>
            <div className="p-6 flex flex-col gap-3">
                <h2 className="mb-4 text-2xl font-bold">Pokemon Types</h2>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {results.map((type) => (
                        <li
                            key={type.name}
                            className="rounded-lg border border-gray-200 p-4 text-center capitalize shadow-sm transition hover:shadow-md"
                        >   
                            <Link href={`/types/${type.name}`}>
                                {type.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

