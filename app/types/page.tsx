import Link from "next/link";

type PokemonListResponse = {
    results: {
        name: string
        url: string
    }[]
}

export default async function PokemonPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { q } = await searchParams;
    const res = await fetch("https://pokeapi.co/api/v2/type");
    const { results }: PokemonListResponse = await res.json();

    const list = results.filter(types => 
        types.name.toLowerCase().includes((q?.toLowerCase() ?? ""))
    )

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">Typen</h2>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.map((types) => {
                    const id = types.url.split("/").filter(Boolean).pop();
                    const name = types.name.charAt(0).toLowerCase() + types.name.slice(1);

                    return (
                        <li
                            key={id}
                            className="rounded-lg border border-gray-200 p-4 text-center capitalize shadow-sm transition hover:shadow-md"
                        >
                            <Link href={`/types/${name}`}>
                                <span className="block text-sm text-gray-500">#{id}</span>
                                {types.name}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}