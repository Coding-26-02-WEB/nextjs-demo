import { neon } from "@neondatabase/serverless";

if (process.env.VERCEL_ENV === "production") process.exit(0);

const sql = neon(process.env.DATABASE_URL!);
await sql`INSERT INTO team (name) VALUES (bulbasaur, charmander, squirtle)`;