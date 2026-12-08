export async function GET(_request: Request, ctx: RouteContext<"/api/pokemon/[id]">) {
    const { id } = await ctx.params;

    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) {
        return Response.json({ error: `Pokemon "${id}" not found` }, { status: 404 });
    }

    const pokemon = await res.json();
    return Response.json(pokemon);
}
