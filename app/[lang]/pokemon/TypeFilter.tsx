import Link from "next/link";
import PokemonTypePill from "@/app/components/PokemonTypePill";
import { getRouteContext } from "@/app/i18n/routeContext";
import { withSearchParams } from "@/app/lib/routes";
import { getTypeNames } from "./filterByType";

type Props = {
  activeType?: string;
  q?: string;
  perPage?: number;
};

// Baut die URL für einen Chip. Die aktuelle Suche (q) bleibt erhalten,
// nur der Typ wird gesetzt bzw. entfernt ("Alle"). perPage bleibt, page fällt weg (zurück auf Seite 1).
function buildHref(pathname: string, type: string | undefined, q: string | undefined, perPage: number | undefined) {
  const params = new URLSearchParams();
  if (type) params.set("type", type);
  if (q) params.set("q", q);
  if (perPage) params.set("perPage", String(perPage));

  return withSearchParams(pathname, params);
}

const activeFilterStyle = "ring-2 ring-white";
const inactiveFilterStyle = "opacity-50 hover:opacity-100";

// Async Server Component: lädt die Typen selbst.
export default async function TypeFilter({ activeType, q, perPage }: Props) {
  const { messages, routes } = await getRouteContext();
  const types = await getTypeNames();

  return (
    <nav aria-label={messages.pokemon.filterByType}>
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href={buildHref(routes.pokemon, undefined, q, perPage)}
            aria-current={!activeType ? "page" : undefined}
            className={`inline-flex items-center rounded-full bg-zinc-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white transition ${!activeType ? activeFilterStyle : inactiveFilterStyle}`}
          >
            {messages.pokemon.allTypes}
          </Link>
        </li>
        {types.map((type) => {
          const isActive = type === activeType;

          return (
            <li key={type}>
              <PokemonTypePill
                type={type}
                href={buildHref(routes.pokemon, type, q, perPage)}
                aria-current={isActive ? "page" : undefined}
                className={isActive ? activeFilterStyle : inactiveFilterStyle}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
