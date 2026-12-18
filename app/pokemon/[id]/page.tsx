import EvolutionOverview from "./EvolutionOverview";
import { getEvolutionStages } from "./evolution";
import { getPokemonSpriteUrl } from "@/app/components/PokemonCard";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import ShinyToggle from "./ShinyToggle";
import { addToTeam } from "@/app/team/teamStore";
import { typeBackgroundColors } from "@/app/utils/typeColors";
import { auth } from "@/app/lib/auth/server";
import { revalidatePath } from "next/cache";

type Pokemon = {
    name: string
    id: number
    types: {
        type: {
            name: string
        }
    }[]
    species: { name: string }
    sprites: {
        front_default: string
        front_shiny: string
    }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const pokemon: Pokemon = await res.json();

    return {
        title: `#${pokemon.id} ${pokemon.name}`,
    }
}

export default async function PokemonDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) {
        notFound();
    }
    const pokemon: Pokemon = await res.json();

    const stages = (await getEvolutionStages(pokemon.species.name))?.map((stage) => ({
        ...stage,
        spriteUrl: /^\d+$/.test(stage.routeId) ? getPokemonSpriteUrl(stage.routeId) : null,
    }));

    async function handleAddToTeam(name: string) {
        "use server";
        const { data: session } = await auth.getSession();
        if (!session) redirect("/auth/sign-in");
        const userId = session.user.id;
        await addToTeam(userId, name);
        revalidatePath("/team");
    }

    return <>
        <section
            data-evolution-card
            className="relative mx-auto mt-10 w-72 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-lg"
        >
            {stages && (
                <canvas
                    aria-hidden="true"
                    data-evolution-bolts
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                />
            )}
            <div data-evolution-origin className="mb-4 flex justify-center rounded-xl bg-gray-100">
                {pokemon.sprites.front_default && (
                    <ShinyToggle
                        normal={pokemon.sprites.front_default}
                        shiny={pokemon.sprites.front_shiny}
                        name={pokemon.name}
                    />
                )}
            </div>
            <p className="text-sm text-gray-500">#{pokemon.id}</p>
            <h3 className="mb-3 text-2xl font-bold capitalize text-gray-900">{pokemon.name}</h3>
            <form action={handleAddToTeam.bind(null, pokemon.name)} className="mb-4">
                <button
                    type="submit"
                    className="w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                >
                    Add to team
                </button>
            </form>
            <ul className="flex justify-center gap-2">
                {pokemon.types.map(({ type }) => (
                    <li
                        key={type.name}
                    >
                        <Link
                            data-pokemon-type
                            href={`/types/${encodeURIComponent(type.name)}`}
                            className={`block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white transition hover:brightness-110 ${typeBackgroundColors[type.name] ?? "bg-gray-800"}`}
                        >
                            {type.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
        {stages && <EvolutionOverview species={pokemon.species.name} stages={stages} />}
    </>;
}
