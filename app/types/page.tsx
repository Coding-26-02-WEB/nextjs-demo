import Link from "next/link";
import Search from "./Search";
import PokemonTypeIcon from "@/app/components/PokemonTypeIcon";
import { typeBackgroundColors } from "@/app/utils/typeColors";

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
                        <li key={id}>
                            <Link
                                href={`/types/${id}`}
                                className={`block h-full rounded-xl p-4 text-center font-semibold capitalize text-white shadow-sm transition hover:-translate-y-1 hover:shadow-md hover:brightness-110 ${typeBackgroundColors[type.name] ?? "bg-gray-800"}`}
                            >
                                <span className="block text-sm font-normal text-white/80">#{id}</span>
                                <span className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                                    <PokemonTypeIcon type={type.name} size={20} />
                                    <span>{type.name}</span>
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}
