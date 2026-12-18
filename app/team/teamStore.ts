import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export type TeamMember = {
    id: number;
    name: string;
};

export async function getTeam(userId: string): Promise<TeamMember[]> {
    const rows = await sql`SELECT id, name FROM team WHERE user_id = ${userId} ORDER BY id`;
    return rows.map(row => ({
        id: Number(row.id),
        name: row.name as string,
    }));
}

export async function addToTeam(userId: string, name: string) {
    await sql`INSERT INTO team (name, user_id) VALUES (${name}, ${userId})`;
}

export async function removeFromTeam(userId: string, id: number) {
    await sql`DELETE FROM team WHERE id = ${id} AND user_id = ${userId}`;
}