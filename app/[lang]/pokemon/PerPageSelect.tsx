"use client";

import { useId } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { withSearchParams } from "@/app/lib/routes";
import { DEFAULT_PAGE_SIZE, PAGE_SIZES, parsePageSize } from "./pageSize";

// Dropdown "Per page: 12 / 24 / 48". The value lives in the URL (?perPage=).
export default function PerPageSelect({ label }: { label: string }) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const id = useId();
    const perPage = parsePageSize(searchParams.get("perPage"));

    function onChange(value: string) {
        // Keep search and type filter, change only perPage.
        const params = new URLSearchParams(searchParams.toString());
        if (Number(value) === DEFAULT_PAGE_SIZE) params.delete("perPage");
        else params.set("perPage", value);
        // Back to page 1, so the user does not end up on an empty or different page.
        params.delete("page");

        router.push(withSearchParams(pathname, params), { scroll: false });
    }

    return (
        <div className="flex items-center gap-2 text-sm">
            <label htmlFor={id}>{label}</label>
            <select
                id={id}
                value={perPage}
                onChange={(e) => onChange(e.currentTarget.value)}
                className="cursor-pointer rounded-full border border-zinc-300 bg-white px-3 py-1 text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                {PAGE_SIZES.map((size) => (
                    <option key={size} value={size}>{size}</option>
                ))}
            </select>
        </div>
    );
}
