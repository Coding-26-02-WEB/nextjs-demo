"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUpAction, type SignUpState } from "./actions";
import type { MessageCatalog } from "@/app/i18n";

const initialState: SignUpState = {};

type SignUpMessages = Pick<
    MessageCatalog["auth"],
    "signUp" | "name" | "email" | "password" | "creatingAccount" | "createAccount" | "alreadyHaveAccount" | "logIn"
>;

export function SignUpForm({ messages }: { messages: SignUpMessages }) {
    const [state, formAction, isPending] = useActionState(signUpAction, initialState);

    return (
        <form
            action={formAction}
            className="mx-auto mt-10 flex w-80 flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg"
        >
            <h2 className="text-center text-2xl font-bold text-gray-900">{messages.signUp}</h2>

            {state.error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                    {state.error}
                </p>
            )}

            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {messages.name}
                <input
                    type="text"
                    name="name"
                    defaultValue={state.name ?? ""}
                    placeholder="Ash Ketchum"
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {messages.email}
                <input
                    type="email"
                    name="email"
                    defaultValue={state.email ?? ""}
                    placeholder="ash@pallet.town"
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {messages.password}
                <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <button
                type="submit"
                disabled={isPending}
                className="mt-2 w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? messages.creatingAccount : messages.createAccount}
            </button>
            <p className="text-center text-sm text-gray-500">
                {messages.alreadyHaveAccount}{" "}
                <Link href="/auth/sign-in" className="font-semibold text-red-500 hover:underline">
                    {messages.logIn}
                </Link>
            </p>
        </form>
    );
}