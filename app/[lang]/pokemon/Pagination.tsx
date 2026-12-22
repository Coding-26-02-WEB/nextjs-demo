import Link from "next/link";
import { getRouteContext } from "@/app/i18n/routeContext";
import { withSearchParams } from "@/app/lib/routes";

type Props = {
    page: number;
    totalPages: number;
    q?: string;
    type?: string;
    perPage?: number;
};

// Builds the URL for a page. Search (q), type filter and perPage stay, only the page changes.
// Page 1 has no `page` parameter, so /pokemon and /pokemon?page=1 are the same URL.
function buildHref(pathname: string, page: number, q: string | undefined, type: string | undefined, perPage: number | undefined) {
    const params = new URLSearchParams();
    if (type) params.set("type", type);
    if (q) params.set("q", q);
    if (perPage) params.set("perPage", String(perPage));
    if (page > 1) params.set("page", String(page));

    return withSearchParams(pathname, params);
}

const buttonStyle = "rounded-full px-4 py-2 text-sm font-semibold";
const activeStyle = "bg-white text-zinc-900 transition hover:bg-zinc-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const disabledStyle = "bg-white/20 text-white/50 cursor-not-allowed";

// Server Component: "Previous", "Page X of Y", "Next".
export default async function Pagination({ page, totalPages, q, type, perPage }: Props) {
    const { messages, routes } = await getRouteContext();
    const { label, previous, next, pageOf } = messages.pokemon.pagination;

    if (totalPages <= 1) return null;

    const hasPrevious = page > 1;
    const hasNext = page < totalPages;

    return (
        <nav aria-label={label} className="mt-4 flex items-center justify-center gap-4">
            {hasPrevious ? (
                <Link href={buildHref(routes.pokemon, page - 1, q, type, perPage)} rel="prev" className={`${buttonStyle} ${activeStyle}`}>
                    {previous}
                </Link>
            ) : (
                <span aria-disabled="true" className={`${buttonStyle} ${disabledStyle}`}>{previous}</span>
            )}

            <p className="text-sm">{pageOf(page, totalPages)}</p>

            {hasNext ? (
                <Link href={buildHref(routes.pokemon, page + 1, q, type, perPage)} rel="next" className={`${buttonStyle} ${activeStyle}`}>
                    {next}
                </Link>
            ) : (
                <span aria-disabled="true" className={`${buttonStyle} ${disabledStyle}`}>{next}</span>
            )}
        </nav>
    );
}
