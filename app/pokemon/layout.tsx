export default function PokemonLayout({ children }: LayoutProps<"/">) {
    return <div className="flex-1 bg-linear-to-b from-sky-800 to-indigo-950 pb-10 text-white">
        {children}
    </div>
}