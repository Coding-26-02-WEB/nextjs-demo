"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Suspense } from "react"

type NavLinkProps = { href: string, children: React.ReactNode }

const baseClass = "text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 p-2 rounded"

function ActiveLink({ href, children }: NavLinkProps) {

    const pathName = usePathname();
    const isActive = pathName.startsWith(href);

    return <Link
        className={`${baseClass} ${isActive ? "border" : ""}`}
        href={href}
    >
        { children }
    </Link>
}

// usePathname() ist auf dynamischen Routen erst zur Laufzeit bekannt und braucht
// mit cacheComponents eine Suspense-Grenze. Fallback: derselbe Link ohne Rahmen.
export default function NavLink({ href, children }: NavLinkProps) {
    return (
        <Suspense fallback={<Link className={baseClass} href={href}>{children}</Link>}>
            <ActiveLink href={href}>{children}</ActiveLink>
        </Suspense>
    )
}
