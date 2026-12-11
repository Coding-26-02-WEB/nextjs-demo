import Link from "next/link";

type TypeListResponse = {
    results: {
        name: string
        url: string
    }[]
}

export default async function TypesPage() {
    // Die API liefert standardmäßig nur 20 Einträge, es gibt aber mehr Typen.
    const res = await fetch("https://pokeapi.co/api/v2/type?limit=100");
    if (!res.ok) {
        throw new Error("Typen konnten nicht geladen werden");
    }
    const { results }: TypeListResponse = await res.json();

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">Typen</h2>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {results.map((type) => (
                    <li
                        key={type.name}
                        className="rounded-lg border border-gray-200 text-center capitalize shadow-sm transition hover:shadow-md"
                    >
                        <Link href={`/types/${type.name}`} className="block p-4">
                            {type.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
