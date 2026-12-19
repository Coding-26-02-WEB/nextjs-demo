import Link from "next/link";
import { getMessages } from "@/app/i18n";
import { routes } from "@/app/lib/routes";

export default function NotFound() {
    const messages = getMessages();
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <p className="text-lg font-medium">{messages.pokemon.notFound}</p>
            <Link href={routes.pokemon} className="underline underline-offset-4">
                {messages.pokemon.backToList}
            </Link>
        </div>
    )
}
