"use client"
import Link from "next/link";
import { authClient } from "../lib/auth/client";

export default function AuthStatus() {
    const { data: session } = authClient.useSession()

    function handleLogout() {
        authClient.signOut();
    }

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
            <span
                className="hidden max-w-40 truncate text-sm text-zinc-500 sm:inline dark:text-zinc-400"
                title={session.user.email}
            >
                {session.user.email}
            </span>
            <button
                onClick={handleLogout}
                className="cursor-pointer rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
                Logout
            </button>
        </div>
    )
}