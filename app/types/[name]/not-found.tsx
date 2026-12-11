import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <p className="text-lg font-medium">Typ nicht gefunden!</p>
            <Link href="/types" className="underline">Zurück zu den Typen</Link>
        </div>
    )
}
