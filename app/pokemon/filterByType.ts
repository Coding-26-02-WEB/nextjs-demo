// Alles rund um den Typ-Filter der Pokémon-Liste.
// Bewusst in einer eigenen Datei, damit page.tsx kaum geändert werden muss.

type NamedResource = {
    name: string
    url: string
}

type ListResponse = {
    results: NamedResource[]
}

type TypeResponse = {
    pokemon: { pokemon: NamedResource }[]
}

// Typen, die keines der ersten 150 Pokémon hat → im Filter ausblenden.
const HIDDEN_TYPES = ["unknown"];

// Namen aller Typen für die Chips (ohne die ausgeblendeten).
export async function getTypeNames(): Promise<string[]> {
    const res = await fetch("https://pokeapi.co/api/v2/type");
    const { results }: ListResponse = await res.json();
    return results.map(t => t.name).filter(name => !HIDDEN_TYPES.includes(name));
}

// Namen aller Pokémon eines Typs (alle Generationen).
// Unbekannter Typ → leeres Set → keine Treffer.
async function getPokemonNamesOfType(type: string): Promise<Set<string>> {
    const res = await fetch(`https://pokeapi.co/api/v2/type/${encodeURIComponent(type)}`);
    if (!res.ok) {
        throw new Error(`Pokémon-Typ "${type}" konnte nicht geladen werden (${res.status} ${res.statusText})`);
    }
    const data: TypeResponse = await res.json();
    return new Set(data.pokemon.map(({ pokemon }) => pokemon.name));
}

// Gibt nur die Pokémon aus `list` zurück, die zum Typ gehören.
// Ohne Typ wird die Liste unverändert zurückgegeben.
export async function filterByType<T extends { name: string }>(list: T[], type?: string): Promise<T[]> {
    if (!type) return list;

    const names = await getPokemonNamesOfType(type);
    return list.filter(pokemon => names.has(pokemon.name));
}
