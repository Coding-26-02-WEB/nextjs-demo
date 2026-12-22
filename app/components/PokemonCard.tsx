import Link from "next/link";
import PokemonSprite from "./PokemonSprite";
import PokemonTypeIcon from "./PokemonTypeIcon";
import { typeBackgroundColors } from "@/app/utils/typeColors";
import { getRouteContext } from "@/app/i18n/routeContext";
import { getDisplayNames } from "@/app/lib/pokemonNames";

export default async function PokemonCard({ id, name, types = [] }: {
    id: string | number | null;
    name: string;
    types?: readonly string[];
}) {
    const { language, messages, routes } = await getRouteContext();
    const names = await getDisplayNames(language);
    const displayName = names.pokemon(id, name);
    const routeId = id ?? name;
    const typeLabels = types.map((type) => ({ type, label: names.type(type) }));
    const hasTypes = typeLabels.length > 0;

    return (
        <Link href={routes.pokemonDetail(routeId)} className="block h-full">
            <article className={`relative h-full rounded-xl border border-gray-200 bg-white px-4 pb-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md ${hasTypes ? "pt-9" : "pt-4"}`}>
                <PokemonSprite id={routeId} name={displayName} />
                <p className="text-xs text-gray-500">
                    #{String(id).padStart(3, "0")}
                </p>
                <h3 className="mt-1 font-semibold capitalize text-gray-900">
                    {displayName}
                </h3>
                {hasTypes && (
                    <div className="absolute top-2 left-2 flex gap-1">
                        <span className="sr-only">{messages.pokemon.typeListLabel(typeLabels.map(({ label }) => label))}</span>
                        {typeLabels.map(({ type, label }) => (
                            <span
                                key={type}
                                title={label}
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
