"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import type { SignUpState } from "./actions";
import type { MessageCatalog } from "@/app/i18n";

const initialState: SignUpState = {};

type SignUpMessages = Pick<
    MessageCatalog["auth"],
    | "signUp"
    | "name"
    | "namePlaceholder"
    | "email"
    | "emailPlaceholder"
    | "password"
    | "signUpPasswordPlaceholder"
    | "creatingAccount"
    | "createAccount"
    | "alreadyHaveAccount"
    | "logIn"
    | "validation"
>;

export function SignUpForm({ action, messages, signInHref }: {
    action: (state: SignUpState, formData: FormData) => Promise<SignUpState>;
    messages: SignUpMessages;
    signInHref: string;
}) {
    const [state, formAction, isPending] = useActionState(action, initialState);

    const [name, setName] = useState(state.name ?? "");
    const [email, setEmail] = useState(state.email ?? "");
    const [password, setPassword] = useState("");

    const isNameValid = name.trim().length > 0;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const isPasswordValid = password.length >= 8;

    const isFormValid = isNameValid && isEmailValid && isPasswordValid;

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
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={messages.namePlaceholder}
                    required
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
                {name.length > 0 && !isNameValid && (
                    <span className="text-xs font-normal text-red-600">
                        {messages.validation.nameRequired}
                    </span>
                )}
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {messages.email}
                <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={messages.emailPlaceholder}
                    required
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
                {email.length > 0 && !isEmailValid && (
                    <span className="text-xs font-normal text-red-600">
                        {messages.validation.invalidEmail}
                    </span>
                )}
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {messages.password}
                <input
                    type="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={messages.signUpPasswordPlaceholder}
                    required
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
                {password.length > 0 && !isPasswordValid && (
                    <span className="text-xs font-normal text-red-600">
                        {messages.validation.passwordTooShort}
                    </span>
                )}
            </label>

            <button
                type="submit"
                disabled={isPending || !isFormValid}
                className="mt-2 w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? messages.creatingAccount : messages.createAccount}
            </button>
            <p className="text-center text-sm text-gray-500">
                {messages.alreadyHaveAccount}{" "}
                <Link href={signInHref} className="font-semibold text-red-500 hover:underline">
                    {messages.logIn}
                </Link>
            </p>
        </form>
    );
}
