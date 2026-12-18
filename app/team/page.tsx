import { getTeam, removeFromTeam } from "./teamStore";
import { Metadata } from "next";
import { revalidatePath } from "next/cache";
import { auth } from "../lib/auth/server";
import PokemonCard from "@/app/components/PokemonCard";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Mein Pokemon Team",
  description: "Pokemon Liste und Suche",
};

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

    const { data: session } = await auth.getSession();
    if (!session) redirect("/auth/sign-in");
    const userId = session!.user.id;

    const members = await getTeam(userId);
    const team = await Promise.all(
        members.map(async ({ id, name }) => ({
            id,
            name,
            ...(await getTeamPokemon(name)),
        }))
    );

    async function handleRemoveFromTeam(id: number) {
        "use server";
        await removeFromTeam(userId, id);
        revalidatePath("/team");
    }

    return (
        <div className="p-6">
            <h2 className="mb-4 text-2xl font-bold">
                My Team <span className="text-base font-normal text-gray-500">({team.length})</span>
            </h2>

            {team.length === 0 ? (
                <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
                    Your team is empty. Add some Pokémon!
                </p>
            ) : (
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {team.map(({ id, name, pokemonId, types }) => (
                        <li key={id} className="flex flex-col gap-2">
                            <PokemonCard id={pokemonId} name={name} types={types} />
                            <form action={handleRemoveFromTeam.bind(null, id)}>
                                <button
                                    type="submit"
                                    className="w-full cursor-pointer rounded-lg bg-red-500 px-3 py-1 text-sm font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                                >
                                    Remove
                                </button>
                            </form>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
