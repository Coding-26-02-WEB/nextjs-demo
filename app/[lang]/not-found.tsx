import Link from "next/link";
import { getRouteContext } from "@/app/i18n/routeContext";

export default async function NotFound() {
    const { messages, routes } = await getRouteContext();
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <p className="text-lg font-medium">{messages.errors.pageNotFound}</p>
            <Link href={routes.home} className="underline underline-offset-4">
                {messages.errors.backToHome}
            </Link>
        </div>
    )
}
