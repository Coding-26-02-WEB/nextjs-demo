import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { typeTextColors } from "@/app/utils/typeColors";
import PokemonCard from "@/app/components/PokemonCard";
import PokemonTypePill from "@/app/components/PokemonTypePill";
import { getTypesByPokemon } from "@/app/lib/pokemonTypes";
import { getDisplayNames } from "@/app/lib/pokemonNames";
import { getRouteContext } from "@/app/i18n/routeContext";
import { isLanguage } from "@/app/i18n/locales";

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
    half_damage_to: TypeRelation[];
    half_damage_from: TypeRelation[];
    no_damage_to: TypeRelation[];
    no_damage_from: TypeRelation[];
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
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  "use cache";

  const { lang, id } = await params;
  if (!isLanguage(lang)) notFound();
  const [type, names] = await Promise.all([getPokemonType(id), getDisplayNames(lang)]);
  const title = names.type(type.name);

  return { title };
}

async function PokemonTypeContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { language, messages, routes } = await getRouteContext();
  const { id } = await params;
  const [type, names] = await Promise.all([getPokemonType(id), getDisplayNames(language)]);
  const pokemon = type.pokemon
    .map(({ pokemon: entry }) => ({ ...entry, id: getPokemonId(entry.url) }))
    .filter((entry) => entry.id)
    .sort((a, b) => Number(a.id) - Number(b.id));
  const typesByPokemon = pokemon.length
    ? await getTypesByPokemon().catch(() => undefined)
    : undefined;

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
      <Link
        href={routes.types}
        className="text-sm font-medium text-black hover:underline"
      >
        {messages.types.allTypes}
      </Link>

      <header className="mb-8 mt-6 bg-gray-700 rounded-xl p-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
          {messages.types.typeLabel(type.id)}
        </p>
        <h1
          className={`mt-2 text-4xl font-bold capitalize ${typeTextColors[type.name] ?? "text-gray-900"}`}
        >
          {names.type(type.name)}
        </h1>
        <p className={`mt-2 ${typeTextColors[type.name] ?? "text-gray-900"}`}>
          {messages.types.pokemonCount(pokemon.length)}
        </p>
      </header>

      <section
        aria-labelledby="damage-relations-heading"
        className="mb-8 grid gap-6 rounded-xl border border-gray-200 bg-white p-6 sm:grid-cols-2"
      >
        <h2 id="damage-relations-heading" className="sr-only">
          {messages.types.damageRelations}
        </h2>
        {[
          {
            title: messages.types.strongAgainst,
            relations: type.damage_relations.double_damage_to,
          },
          {
            title: messages.types.weakAgainst,
            relations: type.damage_relations.double_damage_from,
          },
          {
            title: messages.types.dealsHalfDamageTo,
            relations: type.damage_relations.half_damage_to,
          },
          {
            title: messages.types.takesHalfDamageFrom,
            relations: type.damage_relations.half_damage_from,
          },
          {
            title: messages.types.dealsNoDamageTo,
            relations: type.damage_relations.no_damage_to,
          },
          {
            title: messages.types.takesNoDamageFrom,
            relations: type.damage_relations.no_damage_from,
          },
        ].map(({ title, relations }) => (
          <div key={title}>
            <h3 className="mb-3 font-semibold text-gray-900">{title}</h3>
            {relations.length ? (
              <ul className="flex flex-wrap gap-2">
                {relations.map((relation) => (
                  <li key={relation.name}>
                    <PokemonTypePill type={relation.name} variant="subtle" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">{messages.types.noRelations}</p>
            )}
          </div>
        ))}
      </section>

      {pokemon.length ? (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {pokemon.map((entry) => (
            <li key={entry.id}>
              <PokemonCard
                id={entry.id!}
                name={entry.name}
                types={typesByPokemon?.get(entry.name) ?? [type.name]}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl bg-gray-50 p-6 text-gray-600">
          {messages.types.noPokemon}
        </p>
      )}
    </main>
  );
}

export default async function PokemonTypePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { messages } = await getRouteContext();
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
          <p className="text-gray-500">{messages.types.loadingDetail}</p>
        </main>
      }
    >
      <PokemonTypeContent params={params} />
    </Suspense>
  );
}
