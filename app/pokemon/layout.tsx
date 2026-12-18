import { Metadata } from "next";
import { getMessages } from "@/app/i18n";

export function generateMetadata(): Metadata {
    const messages = getMessages();

    return {
        title: messages.pokemon.listTitle,
        description: messages.pokemon.listDescription,
    };
}

export default function PokemonLayout({ children }: LayoutProps<"/">) {
    return <div className="flex flex-1 flex-col bg-linear-to-b from-sky-800 to-indigo-950 pb-10 text-white">
        {children}
    </div>
}