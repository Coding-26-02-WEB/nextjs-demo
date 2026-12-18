import Link from "next/link";
import { auth } from "../lib/auth/server";
import LogoutButton from "./LogoutButton";
import NavLink from "./NavLink";
import { connection } from "next/server";
import { en } from "@/app/i18n/en";

export default async function AuthStatus() {
    await connection();
    const { data: session } = await auth.getSession()

    if (!session) return (
        <Link
            href="/auth/sign-in"
            className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
            {en.auth.logIn}
        </Link>
    )
    return (
        <div className="flex items-center gap-3">
            <NavLink
                href="/profile"
            >
                <span className="sm:hidden">{en.common.profile}</span>
                <span className="hidden sm:inline">{session.user.email}</span>
            </NavLink>
            <LogoutButton className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800" />
        </div>
    )
}
