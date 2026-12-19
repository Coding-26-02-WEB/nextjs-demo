import Link from "next/link";
import Search from "./Search";
import PokemonTypeIcon from "@/app/components/PokemonTypeIcon";
import { typeBackgroundColors } from "@/app/utils/typeColors";
import { Metadata } from "next";
import { getRouteContext } from "@/app/i18n/routeContext";

type TypeListResponse = {
    results: {
        name: string
        url: string
    }[]
}

export async function generateMetadata(): Promise<Metadata> {
    const { messages } = await getRouteContext();

    return {
        title: messages.common.types,
        description: messages.types.listDescription,
    };
}

export default async function TypePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { messages, routes } = await getRouteContext();
    const { q } = await searchParams;
    const res = await fetch("https://pokeapi.co/api/v2/type");
    const { results }: TypeListResponse = await res.json();

    const list = results.filter(type => 
        type.name.toLowerCase().includes((q?.toLowerCase() ?? ""))
    )

    return (
        <div className="p-6 flex flex-col gap-3">
            <h2 className="mb-4 text-2xl font-bold">{messages.common.types}</h2>
            <Search placeholder={messages.types.searchPlaceholder} />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {list.map((type) => {
                    const id = type.url.split("/").filter(Boolean).pop() ?? type.name;

                    return (
                        <li key={id}>
                            <Link
                                href={routes.typeDetail(id)}
                                className={`flex h-full flex-col items-center justify-center gap-2 rounded-xl p-4 text-center font-semibold capitalize text-white shadow-sm transition hover:-translate-y-1 hover:shadow-md hover:brightness-110 ${typeBackgroundColors[type.name] ?? "bg-gray-800"}`}
                            >
                                <PokemonTypeIcon type={type.name} size={28} />
                                <span>{type.name}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}
