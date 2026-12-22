import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export type TeamMember = {
    id: number;
    name: string;
    pokemonId: number | null 
};


export async function getTeam(userId: string): Promise<TeamMember[]> {
    const rows = await sql`SELECT id, name, pokemon_id  FROM team WHERE user_id = ${userId} ORDER BY id`;
    return rows.map(row => ({
        id: Number(row.id),
        name: String(row.name),
        pokemonId: row.pokemon_id == null ? null : Number(row.pokemon_id),

    }));
}

export async function addToTeam(userId: string, name: string, pokemonId: string | number) {
    await sql`INSERT INTO team (name, user_id, pokemon_id) VALUES (${name}, ${userId}, ${pokemonId})`;
}

export async function removeFromTeam(userId: string, id: number) {
    await sql`DELETE FROM team WHERE id = ${id} AND user_id = ${userId}`;
}