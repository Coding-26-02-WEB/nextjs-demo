"use client"

import { useSearchParams, useRouter } from "next/navigation";
import { en } from "@/app/i18n/en";

export default function Search() {

    const router = useRouter();
    const q = useSearchParams().get("q") ?? ""

    return (
        <input 
            type="search"
            placeholder={en.types.searchPlaceholder}
            onChange={(e) => router.replace(`/types?q=${encodeURIComponent(e.target.value)}`)}
            value={q}
            className="w-full max-w-xs rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors hover:border-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-500 dark:focus:border-zinc-100 dark:focus:ring-zinc-100/10"
        />
    )
}
