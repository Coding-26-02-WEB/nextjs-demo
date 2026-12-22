import { getTeam, removeFromTeam } from "@/app/lib/teamStore";
import { getTeamDamageRelations } from "./weaknesses";
import PokemonTypePill from "@/app/components/PokemonTypePill";
import { Metadata } from "next";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth/server";
import PokemonCard from "@/app/components/PokemonCard";
import { getRouteContext } from "@/app/i18n/routeContext";

export async function generateMetadata(): Promise<Metadata> {
    const { messages } = await getRouteContext();

    return {
        title: messages.team.title,
        description: messages.team.description,
    };
}

async function getTeamPokemon(name: string) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`);
    const pokemon: {
        id: number;
        types?: { slot: number; type: { name: string } }[];
    } = await res.json();

    return {
        pokemonId: pokemon.id,
        types: pokemon.types?.sort((a, b) => a.slot - b.slot).map(({ type }) => type.name),
    };
}

export default async function TeamPage() {
    const { messages, routes } = await getRouteContext();
    const signInHref = routes.signIn;

    const { data: session } = await auth.getSession();
    if (!session) redirect(signInHref);

    const members = await getTeam(session.user.id);
    const team = await Promise.all(
        members.map(async ({ id, name }) => ({
            id,
            name,
            ...(await getTeamPokemon(name)),
        }))
    );

    const groupedTeam = new Map<number, {
        id: number;
        name: string;
        pokemonId: number;
        types?: string[];
        count: number;
    }>();

    for (const member of team) {
        const existing = groupedTeam.get(member.pokemonId);
        if (existing) {
            existing.count += 1;
        } else {
            groupedTeam.set(member.pokemonId, {
                ...member,
                count: 1,
            });
        }
    }

    const groupedMembers = [...groupedTeam.values()];

    const { weaknesses, resistances } = await getTeamDamageRelations(
        team.map(({ types }) => types ?? [])
    );

    async function handleRemoveFromTeam(id: number) {
        "use server";
        const { data: session } = await auth.getSession();
        if (!session) redirect(signInHref);
        await removeFromTeam(session.user.id, id);
        revalidatePath("/[lang]/team", "page");
    }

    return (
        <div className="p-6">
            <h2 className="mb-4 text-2xl font-bold">
                {messages.team.title}{" "}
                <span className="text-base font-normal text-gray-900">({team.length})</span>
            </h2>

            {weaknesses.length > 0 && (
                <section className="mb-6 p-4">
                    <h3 className="mb-3 text-lg font-semibold">{messages.team.weaknesses}</h3>
                    <ul className="flex flex-wrap gap-2">
                        {weaknesses.map((type) => (
                            <li key={type} className="flex items-center gap-2">
                                <PokemonTypePill type={type} />
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    {messages.team.weaknessMultiplier}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {resistances.length > 0 && (
                <section className="mb-6 p-4">
                    <h3 className="mb-3 text-lg font-semibold">{messages.team.resistances}</h3>
                    <ul className="flex flex-wrap gap-2">
                        {resistances.map((type) => (
                            <li key={type} className="flex items-center gap-2">
                                <PokemonTypePill type={type} />
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    {messages.team.resistanceMultiplier}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {team.length === 0 ? (
                <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
                    {messages.team.empty}
                </p>
            ) : (
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {groupedMembers.map(({ id, name, pokemonId, types, count }) => (
                        <li key={pokemonId} className="flex flex-col gap-2">
                            <PokemonCard id={pokemonId} name={name} types={types} count={count} />
                            <form action={handleRemoveFromTeam.bind(null, id)}>
                                <button
                                    type="submit"
                                    className="w-full cursor-pointer rounded-lg bg-red-500 px-3 py-1 text-sm font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                                >
                                    {messages.team.remove}
                                </button>
                            </form>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
