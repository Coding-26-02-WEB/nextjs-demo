import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function getTeam(): Promise<string[]> {
    const rows = await sql`SELECT name FROM team ORDER BY id`;
    return rows.map(row => row.name as string);
}

export async function addToTeam(name: string) {
    await sql`INSERT INTO team (name) VALUES (${name})`;
}

export async function removeFromTeam(name: string) {
    await sql`DELETE FROM team WHERE name = ${name}`;
}