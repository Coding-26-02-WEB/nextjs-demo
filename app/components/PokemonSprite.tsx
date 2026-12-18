"use client";

import Image from "next/image";
import { useState } from "react";

export function getPokemonSpriteUrl(id: string | number) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function PokeballPlaceholder({ className = "mx-auto h-24 w-24" }: { className?: string }) {
    return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
            <circle cx="48" cy="48" r="36" className="fill-gray-100 stroke-gray-300" strokeWidth="3" />
            <path d="M12 48a36 36 0 0 1 72 0Z" className="fill-red-400" />
            <path d="M12 48h72" className="stroke-gray-300" strokeWidth="3" />
            <circle cx="48" cy="48" r="10" className="fill-white stroke-gray-400" strokeWidth="3" />
            <circle cx="48" cy="48" r="4" className="fill-gray-400" />
        </svg>
    );
}

export default function PokemonSprite({ id, name }: { id: string | number; name: string }) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return <PokeballPlaceholder />;
    }

    return (
        <Image
            src={getPokemonSpriteUrl(id)}
            alt={name}
            width={96}
            height={96}
            className="mx-auto h-24 w-24 object-contain [image-rendering:pixelated]"
            onError={() => setFailed(true)}
        />
    );
}
