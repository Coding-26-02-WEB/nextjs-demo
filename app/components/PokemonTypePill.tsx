import Link from "next/link";
import PokemonTypeIcon from "./PokemonTypeIcon";
import { typeBackgroundColors, typeTextColors } from "@/app/utils/typeColors";
import { routes } from "@/app/lib/routes";

export default function PokemonTypePill({
    type,
    variant = "filled",
    href = routes.typeDetail(type),
    className = "",
    "aria-current": ariaCurrent,
}: {
    type: string;
    variant?: "filled" | "subtle";
    href?: string;
    className?: string;
    "aria-current"?: "page";
}) {
    const appearance = variant === "subtle"
        ? `bg-gray-100 text-sm font-medium capitalize hover:bg-gray-200 ${typeTextColors[type] ?? "text-gray-900"}`
        : `text-xs font-semibold uppercase tracking-wide text-white hover:brightness-110 ${typeBackgroundColors[type] ?? "bg-gray-800"}`;

    return (
        <Link
            href={href}
            data-pokemon-type={type}
            aria-current={ariaCurrent}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition ${appearance} ${className}`}
        >
            <PokemonTypeIcon type={type} size={14} />
            {type}
        </Link>
    );
}
