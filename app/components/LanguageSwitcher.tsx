"use client";

import { Check, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { languageConfig, supportedLanguages, type Language } from "@/app/i18n/locales";
import { withSearchParams } from "@/app/lib/routes";

export default function LanguageSwitcher({ language, label }: {
    language: Language;
    label: string;
}) {
    const [, , ...path] = usePathname().split("/");
    const searchParams = useSearchParams();

    return (
        <details
            className="relative shrink-0"
            onKeyDown={(event) => {
                if (event.key === "Escape" && event.currentTarget.open) {
                    event.currentTarget.open = false;
                    event.currentTarget.querySelector("summary")?.focus();
                }
            }}
        >
            <summary
                aria-label={label}
                className="flex min-h-8 cursor-pointer list-none items-center gap-1.5 rounded-lg border border-zinc-300 px-2 text-sm font-medium uppercase text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 [&::-webkit-details-marker]:hidden"
            >
                <Globe size={16} aria-hidden="true" />
                {language}
            </summary>
            <ul className="absolute right-0 top-full z-10 mt-1 max-h-64 w-max min-w-32 max-w-[75vw] overflow-y-auto rounded-lg border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
                {supportedLanguages.map((option) => {
                    const { label, locale } = languageConfig[option];
                    const href = withSearchParams(["", option, ...path].join("/"), searchParams);
                    const isCurrent = option === language;

                    return (
                        <li key={option}>
                            <Link
                                href={href}
                                hrefLang={locale}
                                lang={locale}
                                aria-current={isCurrent ? "page" : undefined}
                                prefetch={false}
                                onClick={(event) => {
                                    const menu = event.currentTarget.closest("details");
                                    if (menu) {
                                        menu.open = false;
                                        menu.querySelector("summary")?.focus();
                                    }
                                }}
                                className="flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm text-zinc-800 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=page]:font-semibold dark:text-zinc-100 dark:hover:bg-zinc-800"
                            >
                                {label}
                                {isCurrent && <Check size={14} aria-hidden="true" />}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </details>
    );
}
