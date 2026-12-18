import { getMessages } from "@/app/i18n";

export default function Loading() {
    const messages = getMessages();
    return (
        <div className="flex flex-1 items-center justify-center">
            <p className="text-lg font-medium">{messages.pokemon.loading}</p>
        </div>
    )
}
