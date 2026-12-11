export async function GET() {
    try {
        const res = await fetch("https://pokeapi.co/api/v2/type");
        if (!res.ok) {
            return Response.json({ error: "Could not load type list" }, { status: 502 });
        }

        const { results } = await res.json();
        return Response.json(results);
    } catch {
        // network error, e.g. PokeAPI is unreachable
        return Response.json({ error: "PokeAPI is unreachable" }, { status: 503 });
    }
}
