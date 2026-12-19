import Link from "next/link";
import { auth } from "../lib/auth/server";
import LogoutButton from "./LogoutButton";
import NavLink from "./NavLink";
import { connection } from "next/server";
import { getMessages } from "@/app/i18n";
import { routes } from "@/app/lib/routes";

export default async function AuthStatus() {
    const messages = getMessages();
    await connection();
    const { data: session } = await auth.getSession()

    if (!session) return (
        <Link
            href={routes.signIn}
            className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
            {messages.auth.logIn}
        </Link>
    )
    return (
        <div className="flex items-center gap-3">
            <NavLink
                href={routes.profile}
            >
                <span className="sm:hidden">{messages.common.profile}</span>
                <span className="hidden sm:inline">{session.user.email}</span>
            </NavLink>
            <LogoutButton
                label={messages.auth.logOut}
                redirectTo={routes.home}
                className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            />
        </div>
    )
}
