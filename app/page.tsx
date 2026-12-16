import Image from "next/image";
import Link from "next/link";
import PokemonCard from "./components/PokemonCard";
import { typeBackgroundColors } from "./utils/typeColors";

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

const features = [
  {
    href: "/pokemon",
    title: "Browse Pokémon",
    text: "Search the first 150 Pokémon and open any of them for details and their shiny sprite.",
  },
  {
    href: "/types",
    title: "Explore types",
    text: "See what each type is strong and weak against, and every Pokémon that has it.",
  },
  {
    href: "/team",
    title: "Build your team",
    text: "Log in to save your favourite Pokémon to your own team.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-16 px-6 py-12">
      <section className="flex flex-col-reverse items-center gap-8 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-500">Pokedex</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-zinc-50">
            Gotta look them all up.
          </h2>
          <p className="mt-4 max-w-md text-gray-600 dark:text-zinc-400">
            Browse Pokémon, learn their types and put together your own team.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
            <Link
              href="/pokemon"
              className="rounded-lg bg-red-500 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
              Browse Pokémon
            </Link>
            <Link
              href="/team"
              className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              My team
            </Link>
          </div>
        </div>
        <div className="flex h-56 w-56 shrink-0 items-center justify-center rounded-full bg-red-50 dark:bg-red-500/10">
          <Image
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
            alt="Pikachu"
            width={200}
            height={200}
            preload
          />
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">Featured Pokémon</h2>
          <Link href="/pokemon" className="text-sm font-semibold text-red-500 hover:underline">
            See all →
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
          <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">Types</h2>
          <Link href="/types" className="text-sm font-semibold text-red-500 hover:underline">
            See all →
          </Link>
        </div>
        <ul className="flex flex-wrap gap-2">
          {types.map((type) => (
            <li key={type}>
              <Link
                href={`/types/${type}`}
                className={`block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white transition hover:brightness-110 ${typeBackgroundColors[type]}`}
              >
                {type}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {features.map(({ href, title, text }) => (
          <Link
            key={href}
            href={href}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="mt-1 text-sm text-gray-600">{text}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
