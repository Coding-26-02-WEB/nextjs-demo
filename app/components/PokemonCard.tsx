import Image from "next/image";
import Link from "next/link";
import PokemonTypeIcon from "./PokemonTypeIcon";
import { typeBackgroundColors } from "@/app/utils/typeColors";
import { getRouteContext } from "@/app/i18n/routeContext";

export function getPokemonSpriteUrl(id: string | number) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export default async function PokemonCard({ id, name, types = [] }: {
    id: string | number | null;
    name: string;
    types?: readonly string[];
}) {
    const { messages, routes } = await getRouteContext();
    const hasTypes = types.length > 0;

    return (
        <Link href={routes.pokemonDetail(id ?? name)} className="block h-full">
            <article className={`relative h-full rounded-xl border border-gray-200 bg-white px-4 pb-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md ${hasTypes ? "pt-9" : "pt-4"}`}>
                {id != null && (
                    <>
                        <Image
                            src={getPokemonSpriteUrl(id)}
                            alt={name}
                            width={96}
                            height={96}
                            unoptimized
                            className="mx-auto h-24 w-24 object-contain [image-rendering:pixelated]"
                        />
                        <p className="text-xs text-gray-500">
                            #{String(id).padStart(3, "0")}
                        </p>
                    </>
                )}
                <h3 className="mt-1 font-semibold capitalize text-gray-900">
                    {name}
                </h3>
                {hasTypes && (
                    <div className="absolute top-2 left-2 flex gap-1">
                        <span className="sr-only">{messages.pokemon.typeListLabel(types)}</span>
                        {types.map((type) => (
                            <span
                                key={type}
                                title={type}
                                aria-hidden="true"
                                className={`grid size-6 place-items-center rounded-full bg-linear-to-b from-white/70 to-white/70 text-gray-900 ${typeBackgroundColors[type] ?? "bg-gray-500"}`}
                            >
                                <PokemonTypeIcon type={type} size={14} />
                            </span>
                        ))}
                    </div>
                )}
            </article>
        </Link>
    );
}
