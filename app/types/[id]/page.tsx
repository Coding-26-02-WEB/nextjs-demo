import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { typeTextColors } from "@/app/typeColors";

type TypeListResponse = {
  results: {
    name: string;
    url: string;
  }[];
};

type TypeRelation = {
  name: string;
  url: string;
};

type PokemonTypeResponse = {
  id: number;
  name: string;
  damage_relations: {
    double_damage_to: TypeRelation[];
    double_damage_from: TypeRelation[];
  };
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

function getTypeId(url: string) {
  return url.split("/").filter(Boolean).at(-1);
}

async function getPokemonType(name: string): Promise<PokemonTypeResponse> {
  const response = await fetch(
    `https://pokeapi.co/api/v2/type/${encodeURIComponent(name)}`,
    {
      next: { revalidate: 3600 },
    },
  );

  if (response.status === 404) notFound();
  if (!response.ok) {
    throw new Error("Unable to load this Pokémon type.");
  }

  return response.json();
}

export async function generateStaticParams() {
  const response = await fetch("https://pokeapi.co/api/v2/type?limit=1000", {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Unable to load Pokémon types for static generation.");
  }

  const { results }: TypeListResponse = await response.json();

  return results.flatMap((type) => {
    const typeId = getTypeId(type.url);

    return typeId ? [{ id: type.name }, { id: typeId }] : [{ id: type.name }];
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  "use cache";

  const { id } = await params;
  const type = await getPokemonType(id);

  return { title: type.name };
}

async function PokemonTypeContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const type = await getPokemonType(id);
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

      <section
        aria-labelledby="damage-relations-heading"
        className="mb-8 grid gap-6 rounded-xl border border-gray-200 bg-white p-6 sm:grid-cols-2"
      >
        <h2 id="damage-relations-heading" className="sr-only">
          Damage relations
        </h2>
        {[
          {
            title: "Strong against",
            relations: type.damage_relations.double_damage_to,
          },
          {
            title: "Weak against",
            relations: type.damage_relations.double_damage_from,
          },
        ].map(({ title, relations }) => (
          <div key={title}>
            <h3 className="mb-3 font-semibold text-gray-900">{title}</h3>
            {relations.length ? (
              <ul className="flex flex-wrap gap-2">
                {relations.map((relation) => (
                  <li key={relation.name}>
                    <Link
                      href={`/types/${encodeURIComponent(relation.name)}`}
                      className={`rounded-full bg-gray-100 px-3 py-1 text-sm font-medium capitalize hover:bg-gray-200 ${typeTextColors[relation.name] ?? "text-gray-900"}`}
                    >
                      {relation.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">None</p>
            )}
          </div>
        ))}
      </section>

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

export default function PokemonTypePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
          <p className="text-gray-500">Loading Pokémon type...</p>
        </main>
      }
    >
      <PokemonTypeContent params={params} />
    </Suspense>
  );
}
