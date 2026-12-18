import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <p className="text-lg font-medium">Seite nicht gefunden!</p>
            <Link href="/" className="underline underline-offset-4">
                Zur Startseite
            </Link>
        </div>
    )
}