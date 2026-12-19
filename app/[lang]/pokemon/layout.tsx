import { Metadata } from "next";
import { getRouteContext } from "@/app/i18n/routeContext";

export async function generateMetadata(): Promise<Metadata> {
    const { messages } = await getRouteContext();

    return {
        title: messages.pokemon.listTitle,
        description: messages.pokemon.listDescription,
    };
}

export default function PokemonLayout({ children }: LayoutProps<"/[lang]/pokemon">) {
    return <div className="flex flex-1 flex-col bg-linear-to-b from-sky-800 to-indigo-950 pb-10 text-white">
        {children}
    </div>
}