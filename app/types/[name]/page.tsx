
import Link from "next/link";
import { notFound } from "next/navigation";


type pokemnonTypeResponse = {
    id: number;
    name: string;
    pokemon: {
        pokemon: {
            name: string;
            url: string;
        }
    }[];
};

export default async function TypePage(params: {params: { name: string }}) {
    
const { name } = await params.params;

const res = await fetch(`https://pokeapi.co/api/v2/type/${name}`);


if (res.status === 404) {
    notFound();
}
if (!res.ok) {
    throw new Error("Failed to fetch Pokemon type");
}  

console.log("res", res);
const typen: pokemnonTypeResponse = await res.json();
console.log("type", typen);

function getPokemonById(url: string) {
    const pokemonId = url.split("/").filter(Boolean).pop();
    return pokemonId;
}
    return (
    <div>
        <h2 className="mb-4 text-2xl font-bold">Pokemon Type: {name} #{typen.id}</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {typen.pokemon.map((pokemon) => (
                <li
                    key={pokemon.pokemon.name}
                    className="rounded-lg border border-gray-200 p-4 text-center capitalize shadow-sm transition hover:shadow-md"
                >   
                <Link href={`/pokemon/${getPokemonById(pokemon.pokemon.url)}`}>
                    {pokemon.pokemon.name}
                </Link>

                </li>
            ))}
        </ul>
    </div>
)
}