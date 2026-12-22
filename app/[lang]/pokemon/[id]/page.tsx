import EvolutionOverview from "./EvolutionOverview";
import { getEvolutionStages } from "./evolution";
import { getPokemonSpriteUrl } from "@/app/utils/pokemonSpriteUrl";
import { notFound, redirect } from "next/navigation";
import ShinyToggle from "./ShinyToggle";
import TeamMembershipButton from "./TeamMembershipButton";
import { addToTeam, getTeam } from "@/app/lib/teamStore";
import CryButton from "./CryButton";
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
    const { data: session } = await auth.getSession();
    const isInTeam = session
        ? (await getTeam(session.user.id)).some((member) => member.name === pokemon.name)
        : false;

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

    async function handleAddToTeam(name: string, _isInTeam: boolean, _formData: FormData) {
        "use server";
        const { data: session } = await auth.getSession();
        if (!session) redirect(signInHref);
        const userId = session.user.id;
        await addToTeam(userId, name, pokemon.id);
        revalidatePath("/[lang]/team", "page");
        return true;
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
                <h3 className="mb-3 text-2xl font-bold capitalize text-gray-900">{pokemon.name}</h3>
                <TeamMembershipButton
                    action={handleAddToTeam.bind(null, pokemon.name)}
                    isInTeam={isInTeam}
                    messages={{
                        addToTeam: messages.pokemon.addToTeam,
                        addingToTeam: messages.pokemon.addingToTeam,
                        alreadyInTeam: messages.pokemon.alreadyInTeam,
                    }}
                />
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
