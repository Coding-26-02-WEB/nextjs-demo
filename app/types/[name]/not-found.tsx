import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <p className="text-lg font-medium">Typ nicht gefunden!</p>
            <Link href="/types" className="underline underline-offset-4">
                Zurück zu allen Typen
            </Link>
        </div>
    )
}
