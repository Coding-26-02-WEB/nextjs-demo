import Link from "next/link";
import { notFound } from "next/navigation";
import { typeTextColors } from "@/app/typeColors";

type PokemonTypeResponse = {
  id: number;
  name: string;
  pokemon: Array<{
    pokemon: {
      name: string;
      url: string;
    };
  }>;
};

function getPokemonId(url: string) {
  const match = url.match(/\/pokemon\/(\d+)\/?$/);
  return match?.[1];
}

export default async function PokemonTypePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const response = await fetch(
    `https://pokeapi.co/api/v2/type/${encodeURIComponent(id)}`,
    {
      next: { revalidate: 3600 },
    },
  );

  if (response.status === 404) notFound();
  if (!response.ok) {
    throw new Error("Unable to load this Pokémon type.");
  }

  const type: PokemonTypeResponse = await response.json();
  const pokemon = type.pokemon
    .map(({ pokemon: entry }) => ({ ...entry, id: getPokemonId(entry.url) }))
    .filter((entry) => entry.id)
    .sort((a, b) => Number(a.id) - Number(b.id));

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
      <Link
        href="/types"
        className="text-sm font-medium text-blue-600 hover:underline"
      >
        ← All types
      </Link>

      <header className="mb-8 mt-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
          Pokémon type #{type.id}
        </p>
        <h1
          className={`mt-2 text-4xl font-bold capitalize ${typeTextColors[type.name] ?? "text-gray-900"}`}
        >
          {type.name}
        </h1>
        <p className={`mt-2 ${typeTextColors[type.name] ?? "text-gray-900"}`}>
          {pokemon.length} Pokémon {pokemon.length === 1 ? "belongs" : "belong"}{" "}
          to this type.
        </p>
      </header>

      {pokemon.length ? (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {pokemon.map((entry) => (
            <li key={entry.id}>
              <Link href={`/pokemon/${entry.id}`} className="block">
                <article className="h-full rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${entry.id}.png`}
                    alt={entry.name}
                    width={96}
                    height={96}
                    className="mx-auto h-24 w-24 object-contain"
                    loading="lazy"
                  />
                  <p className="text-xs text-gray-500">
                    #{String(entry.id).padStart(3, "0")}
                  </p>
                  <h2 className="mt-1 font-semibold capitalize text-gray-900">
                    {entry.name}
                  </h2>
                </article>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl bg-gray-50 p-6 text-gray-600">
          No Pokémon found for this type.
        </p>
      )}
    </main>
  );
}
