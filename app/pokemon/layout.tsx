import { Metadata } from "next";
import { en } from "@/app/i18n/en";

export const metadata: Metadata = {
  title: en.pokemon.listTitle,
  description: en.pokemon.listDescription,
};

export default function PokemonLayout({ children }: LayoutProps<"/">) {
    return <div className="flex flex-1 flex-col bg-linear-to-b from-sky-800 to-indigo-950 pb-10 text-white">
        {children}
    </div>
}
