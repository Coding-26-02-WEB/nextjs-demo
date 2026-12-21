import Image from "next/image";
import Link from "next/link";
import PokemonCard from "@/app/components/PokemonCard";
import PokemonTypePill from "@/app/components/PokemonTypePill";
import { getRouteContext } from "@/app/i18n/routeContext";
import { getDisplayNames } from "@/app/lib/pokemonNames";

const featuredPokemon = [
  { id: 1, name: "bulbasaur" },
  { id: 4, name: "charmander" },
  { id: 7, name: "squirtle" },
  { id: 25, name: "pikachu" },
];

const types = [
  "normal", "fire", "water", "electric", "grass", "ice",
  "fighting", "poison", "ground", "flying"
];

export default async function Home() {
  const { language, messages, routes } = await getRouteContext();
  const names = await getDisplayNames(language);
  const features = [
    {
      href: routes.pokemon,
      ...messages.home.features.pokemon,
    },
    {
      href: routes.types,
      ...messages.home.features.types,
    },
    {
      href: routes.team,
      ...messages.home.features.team,
    },
  ];

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-16 px-6 py-12">
      <section className="flex flex-col-reverse items-center gap-8 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-500">{messages.layout.title}</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-zinc-50">
            {messages.home.tagline}
          </h2>
          <p className="mt-4 max-w-md text-gray-600 dark:text-zinc-400">
            {messages.home.introduction}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
            <Link
              href={routes.pokemon}
              className="rounded-lg bg-red-500 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
              {messages.home.features.pokemon.title}
            </Link>
            <Link
              href={routes.team}
              className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {messages.team.title}
            </Link>
          </div>
        </div>
        <div className="flex h-56 w-56 shrink-0 items-center justify-center rounded-full bg-red-50 dark:bg-red-500/10">
          <Image
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
            alt={names.pokemon(25, "pikachu")}
            width={200}
            height={200}
            preload
          />
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">{messages.home.featuredPokemon}</h2>
          <Link href={routes.pokemon} className="text-sm font-semibold text-red-500 hover:underline">
            {messages.common.seeAll}
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {featuredPokemon.map(({ id, name }) => (
            <li key={id}>
              <PokemonCard id={id} name={name} />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">{messages.common.types}</h2>
          <Link href={routes.types} className="text-sm font-semibold text-red-500 hover:underline">
            {messages.common.seeAll}
          </Link>
        </div>
        <ul className="flex flex-wrap gap-2">
          {types.map((type) => (
            <li key={type}>
              <PokemonTypePill type={type} />
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {features.map(({ href, title, description }) => (
          <Link
            key={href}
            href={href}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="mt-1 text-sm text-gray-600">{description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
