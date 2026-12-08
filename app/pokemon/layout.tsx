export default function PokemonLayout({ children }: LayoutProps<"/">) {
    return <div className="flex-1 bg-amber-900 pb-10">
        {children}
    </div>
}