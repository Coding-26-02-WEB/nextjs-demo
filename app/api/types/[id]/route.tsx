export async function GET(_request: Request, ctx: RouteContext<"/api/types/[id]">) {
    const { id } = await ctx.params;

    const res = await fetch(`https://pokeapi.co/api/v2/type/${id}`);
    if (!res.ok) {
        return Response.json({ error: `Type "${id}" not found` }, { status: 404 });
    }

    const type = await res.json();
    return Response.json(type);
}
