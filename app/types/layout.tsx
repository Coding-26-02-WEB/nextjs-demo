import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Typen",
    description: "Alle Pokemon-Typen und ihre Pokemon",
};

export default function TypesLayout({ children }: LayoutProps<"/types">) {
    return <div className="flex flex-1 flex-col bg-linear-to-b from-sky-800 to-indigo-950 pb-10 text-white">
        {children}
    </div>
}
