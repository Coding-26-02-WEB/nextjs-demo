"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function NavLink({ href, children }: { href: string, children: React.ReactNode }) {

    const pathName = usePathname();
    const isActive = pathName.startsWith(href);

    return <Link 
        className={`text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 p-2 rounded ${isActive ? "border" : ""}`}
        href={href}
    >
        { children }
    </Link>
}