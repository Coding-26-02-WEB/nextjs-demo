"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Language } from "@/app/i18n/locales";
import { getRoutes } from "@/app/lib/routes";

const API = "https://pokeapi.co/api/v2/pokemon";

type ListResponse = {
    count: number;
    results: { name: string; url: string }[];
};

async function fetchList(query: string): Promise<ListResponse> {
    const res = await fetch(`${API}?${query}`);
    if (!res.ok) throw new Error(`PokéAPI responded with ${res.status}`);
    return res.json();
}

export default function RandomButton({ language, label }: { language: Language; label: string }) {

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    // Total number of Pokémon; loaded on the first click and reused afterwards.
    const count = useRef<number | null>(null);

    async function goToRandom() {
        setLoading(true);
        try {
            if (count.current === null) {
                count.current = (await fetchList("limit=1")).count;
            }

            // IDs have gaps (#1025 → #10001), so pick a position in the list instead of an ID.
            const offset = Math.floor(Math.random() * count.current);
            const { results } = await fetchList(`limit=1&offset=${offset}`);
            const id = results[0]?.url.split("/").filter(Boolean).pop();
            if (!id) throw new Error("No Pokémon at this position");

            router.push(getRoutes(language).pokemonDetail(id));
        } catch (error) {
            console.error("Random Pokémon could not be loaded", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            onClick={goToRandom}
            disabled={loading}
            aria-busy={loading}
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 active:scale-95 disabled:cursor-wait disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 dark:focus-visible:outline-zinc-100"
        >
            {label}
        </button>
    )
}
