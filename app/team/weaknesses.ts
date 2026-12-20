type TypeResource = {
  damage_relations: {
    double_damage_from: { name: string }[];
    half_damage_from: { name: string }[];
  };
};

export type TeamDamageRelations = {
  weaknesses: string[];
  resistances: string[];
};

export async function getTeamDamageRelations(
  typesPerMember: string[][]
): Promise<TeamDamageRelations> {
  const uniqueTypes = [...new Set(typesPerMember.flat())];
  const relations = await Promise.all(
    uniqueTypes.map(async (name) => {
      const res = await fetch(`https://pokeapi.co/api/v2/type/${name}`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error(`PokeAPI ${res.status}: type/${name}`);
      const data: TypeResource = await res.json();
      return {
        double: data.damage_relations.double_damage_from.map((e) => e.name),
        half: data.damage_relations.half_damage_from.map((e) => e.name),
      };
    })
  );

  const weaknesses = new Set<string>();
  const resistances = new Set<string>();
  for (const r of relations) {
    for (const t of r.double) weaknesses.add(t);
    for (const t of r.half) resistances.add(t);
  }

  const byName = (a: string, b: string) => a.localeCompare(b);
  return {
    weaknesses: [...weaknesses].sort(byName),
    resistances: [...resistances].sort(byName),
  };
}