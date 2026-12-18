import Link from "next/link";
import { typeBackgroundColors } from "@/app/utils/typeColors";
import { getTypeNames } from "./filterByType";

type Props = {
  activeType?: string;
  q?: string;
};

// Baut die URL für einen Chip. Die aktuelle Suche (q) bleibt erhalten,
// nur der Typ wird gesetzt bzw. entfernt ("Alle").
function buildHref(type: string | undefined, q: string | undefined) {
  const params = new URLSearchParams();
  if (type) params.set("type", type);
  if (q) params.set("q", q);

  const query = params.toString();
  return query ? `/pokemon?${query}` : "/pokemon";
}

const chipBase =
  "inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize text-white transition hover:opacity-100";

// Async Server Component: lädt die Typen selbst.
export default async function TypeFilter({ activeType, q }: Props) {
  const types = await getTypeNames();

  return (
    <nav aria-label="Nach Typ filtern">
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href={buildHref(undefined, q)}
            aria-current={!activeType ? "page" : undefined}
            className={`${chipBase} bg-zinc-700 ${!activeType ? "ring-2 ring-white" : "opacity-50"}`}
          >
            Alle
          </Link>
        </li>
        {types.map((type) => {
          const isActive = type === activeType;

          return (
            <li key={type}>
              <Link
                href={buildHref(type, q)}
                aria-current={isActive ? "page" : undefined}
                className={`${chipBase} ${typeBackgroundColors[type] ?? "bg-gray-500"} ${isActive ? "ring-2 ring-white" : "opacity-50"}`}
              >
                {type}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
