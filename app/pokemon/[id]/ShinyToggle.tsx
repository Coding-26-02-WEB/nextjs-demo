"use client";

import { useState } from "react";
import Image from "next/image";

export default function ShinyToggle({ normal, shiny, name }: { normal: string, shiny: string, name: string }) {
    const [showShiny, setShowShiny] = useState(false);

    return <Image
        src={showShiny ? shiny : normal}
        alt={name}
        width={192}
        height={192}
        className="[image-rendering:pixelated]"
        onClick={() => setShowShiny(!showShiny)}
    />
}