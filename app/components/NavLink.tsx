"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Suspense } from "react"

export default function NavLink({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Suspense fallback={<NavLinkContent href={href} children={children} />}>
            <ActiveNavLink href={href}>{children}</ActiveNavLink>
        </Suspense>
    )
}

function NavLinkContent({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link
            className="text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 p-2 rounded"
            href={href}
        >
            {children}
        </Link>
    )
}

function ActiveNavLink({ href, children }: { href: string, children: React.ReactNode }) {

    const pathName = usePathname();
    const isActive = pathName.startsWith(href);

    return <Link 
        className={`text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 p-2 rounded ${isActive ? "border" : ""}`}
        href={href}
    >
        { children }
    </Link>
}