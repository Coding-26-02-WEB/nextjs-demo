"use client"

import { useSearchParams, useRouter } from "next/navigation";
import { en } from "@/app/i18n/en";

export default function Search() {

    const router = useRouter();
    const searchParams = useSearchParams();
    const q = searchParams.get("q") ?? ""

    // Nur `q` ändern, alle anderen Parameter (z. B. `type`) bleiben erhalten.
    function handleChange(value: string) {
        const params = new URLSearchParams(searchParams);
        if (value) params.set("q", value);
        else params.delete("q");

        const query = params.toString();
        router.replace(query ? `/pokemon?${query}` : "/pokemon");
    }

    return (
        <input 
            type="search"
            placeholder={en.pokemon.searchPlaceholder}
            onChange={(e) => handleChange(e.target.value)}
            value={q}
            className="w-full max-w-xs rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors hover:border-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-500 dark:focus:border-zinc-100 dark:focus:ring-zinc-100/10"
        />
    )
}