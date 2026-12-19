import { getRouteContext } from "@/app/i18n/routeContext";

export default async function Loading() {
    const { messages } = await getRouteContext();
    return (
        <div className="flex flex-1 items-center justify-center">
            <p className="text-lg font-medium">{messages.pokemon.loading}</p>
        </div>
    )
}
