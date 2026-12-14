import { getTeam } from "./teamStore";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mein Pokemon Team",
  description: "Pokemon Liste und Suche",
};

export default async function TeamPage() {

    const team = await getTeam();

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
                            {name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
