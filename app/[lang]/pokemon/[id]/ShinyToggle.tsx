"use client";

import { useState } from "react";
import Image from "next/image";
import { PokeballPlaceholder } from "@/app/components/PokemonSprite";

export default function ShinyToggle({ normal, shiny, name }: { normal: string, shiny: string | null, name: string }) {
    const [showShiny, setShowShiny] = useState(false);
    const [shinyIsMissing, setShinyIsMissing] = useState(false);
    const src = showShiny ? shiny : normal;

    function toggle() {
        setShowShiny((current) => !current);
        setShinyIsMissing(false);
    }

    if (!src || shinyIsMissing) {
        return (
            <div onClick={toggle} className="cursor-pointer">
                <PokeballPlaceholder className="h-48 w-48" />
            </div>
        );
    }

    return <Image
        src={src}
        alt={name}
        width={192}
        height={192}
        unoptimized
        className="[image-rendering:pixelated]"
        onClick={toggle}
        onError={() => setShinyIsMissing(true)}
    />
}