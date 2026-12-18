type TypeResource = {
  damage_relations: { double_damage_from: { name: string }[] };
};

export type WeaknessRow = { type: string; count: number };

export async function countWeaknesses(
  typesPerMember: string[][]
): Promise<WeaknessRow[]> {
  const uniqueTypes = [...new Set(typesPerMember.flat())];
  const attackers = await Promise.all(
    uniqueTypes.map(async (name) => {
      const res = await fetch(`https://pokeapi.co/api/v2/type/${name}`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error(`PokeAPI ${res.status}: type/${name}`);
      const data: TypeResource = await res.json();
      return new Set(
        data.damage_relations.double_damage_from.map((entry) => entry.name)
      );
    })
  );
  const attackersByName = new Map(
    uniqueTypes.map((name, index) => [name, attackers[index]])
  );
  const counts = new Map<string, number>();
  for (const types of typesPerMember) {
    const weakAgainst = new Set<string>();
    for (const name of new Set(types)) {
      for (const attacker of attackersByName.get(name) ?? []) {
        weakAgainst.add(attacker);
      }
    }
    for (const attacker of weakAgainst) {
      counts.set(attacker, (counts.get(attacker) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));
}