const apiBase = "https://pokeapi.co/api/v2";
const requestTimeoutMs = 3000;

type SpeciesReference = { name: string; url: string };

type ChainLink = {
  species: SpeciesReference;
  evolves_to: ChainLink[];
};

export type EvolutionTarget = { name: string; routeId: string };

export type EvolutionStage = EvolutionTarget & {
  isCurrent: boolean;
  isLater: boolean;
  depth: number;
};

// Für den Link nehme ich die Nummer aus der URL, wenn sie da ist.
function toTarget(species: SpeciesReference): EvolutionTarget {
  const id = species.url.match(/\/pokemon-species\/(\d+)\/?$/)?.[1];
  return { name: species.name, routeId: id ?? species.name };
}

// Alle Stufen bleiben in der Liste, auch wenn sich die Entwicklung verzweigt.
export function listEvolutionStages(
  link: ChainLink,
  species: string,
  isLater = false,
  depth = 0,
): EvolutionStage[] {
  const isCurrent = link.species.name === species;
  return [
    { ...toTarget(link.species), isCurrent, isLater, depth },
    ...link.evolves_to.flatMap((child) =>
      listEvolutionStages(child, species, isLater || isCurrent, depth + 1),
    ),
  ];
}

// Erst die Pokémon-Art laden, dann über ihre Ketten-ID die Entwicklungen holen.
export async function getEvolutionStages(
  species: string,
): Promise<EvolutionStage[] | undefined> {
  try {
    const options = { signal: AbortSignal.timeout(requestTimeoutMs) };
    const speciesResponse = await fetch(
      `${apiBase}/pokemon-species/${encodeURIComponent(species)}/`,
      options,
    );
    if (!speciesResponse.ok) return;

    const { evolution_chain } = await speciesResponse.json();
    const chainId = evolution_chain?.url?.match(
      /\/evolution-chain\/(\d+)\/?$/,
    )?.[1];
    if (!chainId) return;

    const chainResponse = await fetch(
      `${apiBase}/evolution-chain/${chainId}/`,
      options,
    );
    if (!chainResponse.ok) return;

    const { chain }: { chain: ChainLink } = await chainResponse.json();
    const stages = listEvolutionStages(chain, species);
    if (!stages.some((stage) => stage.isCurrent) || stages.length < 2) return;
    return stages;
  } catch {
    return undefined;
  }
}
