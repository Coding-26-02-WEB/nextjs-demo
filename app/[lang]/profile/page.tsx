import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { auth } from "@/app/lib/auth/server";
import { getTeam } from "@/app/lib/teamStore";
import LogoutButton from "@/app/components/LogoutButton";
import { getRouteContext } from "@/app/i18n/routeContext";
import { redirect } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
    const { messages } = await getRouteContext();

    return {
        title: messages.common.profile,
    };
}

export default async function ProfilePage() {
    const { messages, routes, locale } = await getRouteContext();
    const { data: session } = await auth.getSession();
    if (!session) redirect(routes.signIn);
    const user = session.user;

    const team = await getTeam(user.id);

    return (
        <section className="mx-auto mt-10 w-80 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-lg">
            {user.image ? (
                <Image
                    src={user.image}
                    alt={user.name}
                    width={96}
                    height={96}
                    unoptimized
                    className="mx-auto mb-4 h-24 w-24 rounded-full object-cover"
                />
            ) : (
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-red-500 text-4xl font-bold uppercase text-white">
                    {(user.name || user.email).charAt(0)}
                </div>
            )}
            <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
            <p className="mb-6 break-all text-sm text-gray-500">{user.email}</p>

            <dl className="mb-6 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl bg-gray-100 p-3">
                    <dt className="text-xs text-gray-500">{messages.profile.teamSize}</dt>
                    <dd className="text-lg font-semibold text-gray-900">{team.length}</dd>
                </div>
                <div className="rounded-xl bg-gray-100 p-3">
                    <dt className="text-xs text-gray-500">{messages.profile.memberSince}</dt>
                    <dd className="text-sm font-semibold text-gray-900">
                        {new Date(user.createdAt).toLocaleDateString(locale, { dateStyle: "medium" })}
                    </dd>
                </div>
            </dl>

            <Link
                href={routes.team}
                className="block w-full rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
                {messages.profile.viewTeam}
            </Link>
            <LogoutButton
                label={messages.auth.logOut}
                redirectTo={routes.home}
                className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400"
            />
        </section>
    )
}
