import Link from "next/link";
import PokemonTypeIcon from "./PokemonTypeIcon";
import { typeBackgroundColors, typeTextColors } from "@/app/utils/typeColors";
import { getRouteContext } from "@/app/i18n/routeContext";
import { getDisplayNames } from "@/app/lib/pokemonNames";

export default async function PokemonTypePill({
    type,
    variant = "filled",
    href,
    className = "",
    "aria-current": ariaCurrent,
}: {
    type: string;
    variant?: "filled" | "subtle";
    href?: string;
    className?: string;
    "aria-current"?: "page";
}) {
    const { language, routes } = await getRouteContext();
    const names = await getDisplayNames(language);
    const target = href ?? routes.typeDetail(type);
    const appearance = variant === "subtle"
        ? `bg-gray-100 text-sm font-medium capitalize hover:bg-gray-200 ${typeTextColors[type] ?? "text-gray-900"}`
        : `text-xs font-semibold uppercase tracking-wide text-white hover:brightness-110 ${typeBackgroundColors[type] ?? "bg-gray-800"}`;

    return (
        <Link
            href={target}
            data-pokemon-type={type}
            aria-current={ariaCurrent}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition ${appearance} ${className}`}
        >
            <PokemonTypeIcon type={type} size={14} />
            {names.type(type)}
        </Link>
    );
}
