"use client";

import { useRouter } from "next/navigation";
import type { Language } from "@/app/i18n/locales";
import { getRoutes } from "@/app/lib/routes";

export default function RandomButton({ language, label }: { language: Language; label: string }) {

    const router = useRouter();

    function goToRandom() {
        const id = Math.floor(Math.random() * 151) + 1;
        router.push(getRoutes(language).pokemonDetail(id));
    }

    return (
        <button
            onClick={goToRandom}
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 dark:focus-visible:outline-zinc-100"
        >
            {label}
        </button>
    )
}
