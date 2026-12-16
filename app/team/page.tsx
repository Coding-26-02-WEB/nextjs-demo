import { getTeam, removeFromTeam } from "./teamStore";
import { Metadata } from "next";
import { revalidatePath } from "next/cache";
import { auth } from "../lib/auth/server";
import { redirect } from "next/navigation";
import { use } from "react";

export const metadata: Metadata = {
  title: "Mein Pokemon Team",
  description: "Pokemon Liste und Suche",
};

export default async function TeamPage() {

    const { data: session } = await auth.getSession();
    if (!session) redirect("/auth/sign-in");
    const userId = session.user.id;

    const team = await getTeam(userId);

    async function handleRemoveFromTeam(name: string) {
        "use server";
        await removeFromTeam(userId, name);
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
                    {team.map((name, index) => (
                        <li
                            // the same Pokémon can be added twice, so the name alone isn't unique
                            key={`${name}-${index}`}
                            className="rounded-lg border border-gray-200 p-4 text-center font-semibold capitalize shadow-sm"
                        >
                            <p className="mb-3">{name}</p>
                            <form action={handleRemoveFromTeam.bind(null, name)}>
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
