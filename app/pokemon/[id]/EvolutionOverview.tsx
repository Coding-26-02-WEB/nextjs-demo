"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { routes } from "@/app/lib/routes";
import type { EvolutionStage } from "./evolution";
import { playEvolutionLightning } from "./evolutionLightning";

const pendingEvolutionKey = "pokedex:pending-evolution";
const pendingEvolutionMs = 10_000;
const fallbackGlowColor = "#94a3b8";

type EvolutionOverviewProps = {
    species: string;
    heading: string;
    stages: (EvolutionStage & { spriteUrl: string | null; label: string })[];
};

function rememberEvolution(species: string) {
    try {
        sessionStorage.setItem(
            pendingEvolutionKey,
            JSON.stringify({
                species,
                expiresAt: Date.now() + pendingEvolutionMs,
            }),
        );
    } catch {
        // Wenn der Browser hier nichts speichern kann, geht der Link trotzdem. Nur der Blitz bleibt aus.
        return;
    }
}

export default function EvolutionOverview({ species, heading, stages }: EvolutionOverviewProps) {
    const overviewRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const card = document.querySelector("[data-evolution-card]");
        const badge = card?.querySelector("[data-pokemon-type]");
        const color = badge ? window.getComputedStyle(badge).backgroundColor : fallbackGlowColor;
        overviewRef.current?.style.setProperty("--evolution-type-color", color);

        try {
            const saved = sessionStorage.getItem(pendingEvolutionKey);
            if (!saved) return;
            sessionStorage.removeItem(pendingEvolutionKey);
            const pending = JSON.parse(saved);
            if (pending.species !== species || pending.expiresAt <= Date.now()) return;
        } catch {
            return;
        }

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const canvas = card?.querySelector<HTMLCanvasElement>("[data-evolution-bolts]");
        const sprite = card?.querySelector("[data-evolution-origin] img");
        if (!card || !canvas || !sprite) return;

        const rect = canvas.getBoundingClientRect();
        const imageRect = sprite.getBoundingClientRect();

        void playEvolutionLightning(canvas, color, {
            x: imageRect.left - rect.left + imageRect.width / 2,
            y: imageRect.top - rect.top + imageRect.height / 2,
        });
    }, [species]);

    return (
        <section
            ref={overviewRef}
            aria-label={heading}
            className="mx-auto mt-5 w-full max-w-6xl px-3 pb-6 text-center"
        >
            <h2 className="mb-3 text-lg font-bold text-white">{heading}</h2>
            <div className="overflow-x-auto px-1 pb-3 pt-1">
                <ul className="mx-auto flex w-max max-w-none flex-nowrap gap-2">
                    {stages.map((stage) => {
                        const content = (
                            <>
                                {stage.spriteUrl && (
                                    <Image
                                        src={stage.spriteUrl}
                                        alt=""
                                        width={48}
                                        height={48}
                                        unoptimized
                                        className="mx-auto [image-rendering:pixelated]"
                                    />
                                )}
                                <span className="block whitespace-nowrap capitalize">{stage.name}</span>
                                <span className="mt-1 whitespace-nowrap text-xs font-medium text-gray-600">
                                    {stage.label}
                                </span>
                            </>
                        );
                        const tile = "flex h-full min-h-28 min-w-24 flex-col justify-center rounded-lg border px-3 py-2.5 text-sm font-medium text-gray-900";
                        return (
                            <li key={stage.routeId} className="shrink-0">
                                {stage.isCurrent ? (
                                    <div
                                        aria-current="true"
                                        className={`${tile} border-slate-300 bg-white ring-2 ring-(--evolution-type-color,var(--color-slate-400)) shadow-[0_0_10px_var(--evolution-type-color,var(--color-slate-400))]`}
                                    >
                                        {content}
                                    </div>
                                ) : (
                                    <Link
                                        href={routes.pokemonDetail(stage.routeId)}
                                        className={`${tile} border-gray-200 bg-white hover:border-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500`}
                                        onNavigate={stage.isLater ? () => rememberEvolution(stage.name) : undefined}
                                    >
                                        {content}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
