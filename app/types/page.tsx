import Link from "next/link";
import TypeSearch from "./TypeSearch";

type TypeListResponse = {
    results: {
        name: string
        url: string
    }[]
}

export default async function TypesPage({ searchParams }: PageProps<"/types">) {
    const { q } = await searchParams;
    // ?q=a&q=b liefert ein Array, dann zählt der erste Wert
    const query = (Array.isArray(q) ? q[0] : q)?.toLowerCase() ?? "";
    const res = await fetch("https://pokeapi.co/api/v2/type?limit=100");
    if (!res.ok) {
        throw new Error("Typen konnten nicht geladen werden");
    }
    const { results }: TypeListResponse = await res.json();
    const list = results.filter((type) => type.name.toLowerCase().includes(query));

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">Typen</h2>
            <TypeSearch />
            {list.length === 0 && <p>Kein Typ passt zur Suche.</p>}
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.map((type) => (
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
