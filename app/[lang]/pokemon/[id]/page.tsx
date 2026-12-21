import EvolutionOverview from "./EvolutionOverview";
import { getEvolutionStages } from "./evolution";
import { getPokemonSpriteUrl } from "@/app/utils/pokemonSpriteUrl";
import { notFound, redirect } from "next/navigation";
import ShinyToggle from "./ShinyToggle";
import CryButton from "./CryButton";
import { addToTeam } from "@/app/lib/teamStore";
import PokemonTypePill from "@/app/components/PokemonTypePill";
import { PokeballPlaceholder } from "@/app/components/PokemonSprite";
import { auth } from "@/app/lib/auth/server";
import { revalidatePath } from "next/cache";
import { getRouteContext } from "@/app/i18n/routeContext";
import { getDisplayNames } from "@/app/lib/pokemonNames";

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
        front_default: string | null
        front_shiny: string | null
    }
    cries: {
        latest: string | null
    }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { language, messages } = await getRouteContext();
    const { id } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) {
        return {
            title: messages.pokemon.notFound,
        }
    }
    const pokemon: Pokemon = await res.json();
    const names = await getDisplayNames(language);

    return {
        title: `#${pokemon.id} ${names.pokemon(pokemon.id, pokemon.name)}`,
    }
}

export default async function PokemonDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { language, messages, routes } = await getRouteContext();
    const signInHref = routes.signIn;
    const { id } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) {
        notFound();
    }
    const pokemon: Pokemon = await res.json();

    const [names, evolutionStages] = await Promise.all([
        getDisplayNames(language),
        getEvolutionStages(pokemon.species.name),
    ]);
    const displayName = names.pokemon(pokemon.id, pokemon.name);
    const stages = evolutionStages?.map((stage) => ({
        ...stage,
        displayName: names.pokemon(stage.routeId, stage.name),
        spriteUrl: /^\d+$/.test(stage.routeId) ? getPokemonSpriteUrl(stage.routeId) : null,
        label: messages.pokemon.evolution.stageLabel(stage.depth),
        href: routes.pokemonDetail(stage.routeId),
    }));

    async function handleAddToTeam(name: string, pokemonId: string) {
        "use server";
        const { data: session } = await auth.getSession();
        if (!session) redirect(signInHref);
        const userId = session.user.id;
        await addToTeam(userId, name, pokemonId);
        revalidatePath("/[lang]/team", "page");
    }

    return (
        <>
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
                    {pokemon.sprites.front_default ? (
                        <ShinyToggle
                            normal={pokemon.sprites.front_default}
                            shiny={pokemon.sprites.front_shiny}
                            name={displayName}
                        />
                    ) : (
                        <PokeballPlaceholder className="h-48 w-48" />
                    )}
                </div>
                <p className="text-sm text-gray-500">#{pokemon.id}</p>
                <h3 className="mb-3 text-2xl font-bold capitalize text-gray-900">{displayName}</h3>
                <form action={handleAddToTeam.bind(null, pokemon.name)} className="mb-4">
                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                    >
                        {messages.pokemon.addToTeam}
                    </button>
                </form>
                {pokemon.cries.latest && (
                    <CryButton src={pokemon.cries.latest} label={messages.pokemon.playCry} />
                )}
                <ul className="flex flex-wrap justify-center gap-2">
                    {pokemon.types.map(({ type }) => (
                        <li key={type.name}>
                            <PokemonTypePill type={type.name} />
                        </li>
                    ))}
                </ul>
            </section>
            {stages && (
                <EvolutionOverview
                    species={pokemon.species.name}
                    heading={messages.pokemon.evolution.heading}
                    stages={stages}
                />
            )}
        </>
    );
}
