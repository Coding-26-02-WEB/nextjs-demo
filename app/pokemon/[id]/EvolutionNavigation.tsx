"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { playEvolutionLightning } from "./evolutionLightning";
import type { EvolutionNeighbors, EvolutionTarget } from "./evolution";

const fallbackGlowColor = "#94a3b8";

const arrowClass =
  "pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-900 shadow-sm transition-colors hover:border-red-500 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600";

function EvolutionArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      {direction === "left" ? (
        <path d="M19 12H5m7 7-7-7 7-7" />
      ) : (
        <path d="M5 12h14m-7-7 7 7-7 7" />
      )}
    </svg>
  );
}

function pokemonHref(target: EvolutionTarget) {
  return `/pokemon/${encodeURIComponent(target.routeId)}`;
}

export default function EvolutionNavigation({ previous, next }: EvolutionNeighbors) {
  const router = useRouter();
  const navigationRef = useRef<HTMLElement>(null);
  const isAnimating = useRef(false);

  function animateForward(href: string, event: { preventDefault(): void }) {
    const card = navigationRef.current?.closest("[data-evolution-card]");
    const canvas = card?.querySelector<HTMLCanvasElement>("[data-evolution-bolts]");
    const image = card?.querySelector("[data-evolution-origin] img")
      ?? card?.querySelector("[data-evolution-origin]");
    if (!card || !canvas || !image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    if (isAnimating.current) {
      event.preventDefault();
      return;
    }

    const typeBadge = card.querySelector("[data-pokemon-type]");
    const glowColor = typeBadge
      ? window.getComputedStyle(typeBadge).backgroundColor
      : fallbackGlowColor;
    const bounds = canvas.getBoundingClientRect();
    const imageBounds = image.getBoundingClientRect();
    const origin = {
      x: imageBounds.left + imageBounds.width / 2 - bounds.left,
      y: imageBounds.top + imageBounds.height / 2 - bounds.top,
    };
    const lightning = playEvolutionLightning(canvas, glowColor, origin);
    if (!lightning) return;

    event.preventDefault();
    isAnimating.current = true;
    void lightning.then(() => {
      isAnimating.current = false;
      if (card.isConnected) router.push(href);
    });
  }

  if (!previous && next.length === 0) return null;

  return (
    <nav
      ref={navigationRef}
      aria-label="Entwicklung"
      className="relative z-10 mt-2 flex items-start sm:pointer-events-none sm:absolute sm:-inset-x-14 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2"
    >
      {previous && (
        <Link
          href={pokemonHref(previous)}
          aria-label={`Vorherige Entwicklung: ${previous.name}`}
          className={arrowClass}
        >
          <EvolutionArrow direction="left" />
        </Link>
      )}

      <div className="relative ml-auto">
        {next.length === 1 && (
          <Link
            href={pokemonHref(next[0])}
            onNavigate={(event) => animateForward(pokemonHref(next[0]), event)}
            aria-label={`Nächste Entwicklung: ${next[0].name}`}
            className={arrowClass}
          >
            <EvolutionArrow direction="right" />
          </Link>
        )}
        {next.length > 1 && (
          <details className="pointer-events-auto">
            <summary
              aria-label="Entwicklung auswählen"
              className={`${arrowClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
            >
              <EvolutionArrow direction="right" />
            </summary>
            <ul className="absolute right-0 mt-2 min-w-36 rounded-lg border border-gray-200 bg-white p-2 text-left text-sm text-gray-900 shadow-lg">
              {next.map((species) => (
                <li key={species.routeId}>
                  <Link
                    href={pokemonHref(species)}
                    onNavigate={(event) => animateForward(pokemonHref(species), event)}
                    className="block rounded px-2 py-1 capitalize hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-red-600"
                  >
                    {species.name}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </nav>
  );
}
