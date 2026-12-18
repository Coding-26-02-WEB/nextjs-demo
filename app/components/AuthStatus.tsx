import Link from "next/link";
import { auth } from "../lib/auth/server";
import LogoutButton from "./LogoutButton";
import { connection } from "next/server";

export default async function AuthStatus() {
    await connection();
    const { data: session } = await auth.getSession()

    if (!session) return (
        <Link
            href="/auth/sign-in"
            className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
            Log in
        </Link>
    )
    return (
        <div className="flex items-center gap-3">
            <Link
                href="/profile"
                className="max-w-40 truncate text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                title={session.user.email}
            >
                <span className="sm:hidden">Profile</span>
                <span className="hidden sm:inline">{session.user.email}</span>
            </Link>
            <LogoutButton className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800" />
        </div>
    )
}
