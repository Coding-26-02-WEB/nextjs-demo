"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { withSearchParams } from "@/app/lib/routes";

export default function Search({ label, placeholder }: { label: string; placeholder: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";

  const [value, setValue] = useState(q);
  const timer = useRef<number | undefined>(undefined);
  const lastSentURL = useRef(q);

  useEffect(() => {
    if (q === lastSentURL.current) return;

    window.clearTimeout(timer.current);
    lastSentURL.current = q;
    setValue(q);
  }, [q]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function onChange(next: string) {
    setValue(next);
    window.clearTimeout(timer.current);

    timer.current = window.setTimeout(() => {
      const query = next.trim();
      if (query === lastSentURL.current) return;

      const params = new URLSearchParams(searchParams.toString());
      if (query) params.set("q", query);
      else params.delete("q");
      // New search → start again on page 1.
      params.delete("page");

      lastSentURL.current = query;
      router.replace(withSearchParams(pathname, params), {
        scroll: false,
      });
    }, 400);
  }

  return (
    <input
      type="search"
      aria-label={label}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.currentTarget.value)}
      className="w-full max-w-xs rounded-full border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-700"
    />
  );
}
