import Link from "next/link"

export default function NotFound() {
    return (
        <div className="flex flex-1 items-center justify-center">
            <p className="text-lg font-medium">Typ nicht gefunden...</p>
            <Link
                href="/types"
                className="mt-4 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 dark:focus-visible:outline-zinc-100"
            >
                Zurück zu Typen
            </Link>
        </div>
    )
}