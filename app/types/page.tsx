import Link from "next/link";
import Search from "./Search";

type TypeListResponse = {
    results: {
        name: string
        url: string
    }[]
}

export default async function TypePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { q } = await searchParams;
    const res = await fetch("https://pokeapi.co/api/v2/type");
    const { results }: TypeListResponse = await res.json();

    const list = results.filter(type => 
        type.name.toLowerCase().includes((q?.toLowerCase() ?? ""))
    )

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">Types</h2>
            <Search />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.map((type) => {
                    const id = type.url.split("/").filter(Boolean).pop();

                    return (
                        <li
                            key={id}
                            className="rounded-lg border border-gray-200 p-4 text-center capitalize shadow-sm transition hover:shadow-md"
                        >
                            <Link href={`/types/${id}`}>
                                <span className="block text-sm text-gray-500">#{id}</span>
                                {type.name}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}