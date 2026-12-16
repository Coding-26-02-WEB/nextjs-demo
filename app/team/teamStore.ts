import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function getTeam(userId: string): Promise<string[]> {
    const rows = await sql`SELECT name FROM team WHERE user_id = ${userId} ORDER BY id`;
    return rows.map(row => row.name as string);
}

export async function addToTeam(userId: string, name: string) {
    await sql`INSERT INTO team (name, user_id) VALUES (${name}, ${userId})`;
}

export async function removeFromTeam(userId: string, name: string) {
    await sql`DELETE FROM team WHERE name = ${name} AND user_id = ${userId}`;
}