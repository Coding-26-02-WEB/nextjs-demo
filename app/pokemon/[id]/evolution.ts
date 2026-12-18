const apiBase = "https://pokeapi.co/api/v2";
const requestTimeoutMs = 3000;

type SpeciesReference = { name: string; url: string };

type ChainLink = {
  species: SpeciesReference;
  evolves_to: ChainLink[];
};

export type EvolutionTarget = { name: string; routeId: string };

export type EvolutionNeighbors = {
  previous?: EvolutionTarget;
  next: EvolutionTarget[];
};

// Für den Link nehme ich die Nummer aus der URL, wenn sie da ist.
function toTarget(species: SpeciesReference): EvolutionTarget {
  const id = species.url.match(/\/pokemon-species\/(\d+)\/?$/)?.[1];
  return { name: species.name, routeId: id ?? species.name };
}

// Ich gehe die Entwicklungszweige durch, bis ich das aktuelle Pokémon finde.
export function findEvolutionNeighbors(
  link: ChainLink,
  species: string,
  previous?: EvolutionTarget,
): EvolutionNeighbors | undefined {
  if (link.species.name === species) {
    return { previous, next: link.evolves_to.map((child) => toTarget(child.species)) };
  }

  for (const child of link.evolves_to) {
    const match = findEvolutionNeighbors(child, species, toTarget(link.species));
    if (match) return match;
  }
}

// Erst die Pokémon-Art laden, dann über ihre Ketten-ID die Entwicklungen holen.
export async function getEvolutionNeighbors(
  species: string,
): Promise<EvolutionNeighbors | undefined> {
  try {
    const options = { signal: AbortSignal.timeout(requestTimeoutMs) };
    const speciesResponse = await fetch(
      `${apiBase}/pokemon-species/${encodeURIComponent(species)}/`,
      options,
    );
    if (!speciesResponse.ok) return;

    const { evolution_chain } = await speciesResponse.json();
    const chainId = evolution_chain?.url?.match(/\/evolution-chain\/(\d+)\/?$/)?.[1];
    if (!chainId) return;

    const chainResponse = await fetch(`${apiBase}/evolution-chain/${chainId}/`, options);
    if (!chainResponse.ok) return;

    const { chain }: { chain: ChainLink } = await chainResponse.json();
    return findEvolutionNeighbors(chain, species);
  } catch {
    return undefined;
  }
}
