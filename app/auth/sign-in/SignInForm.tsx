"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signInAction, type SignInState } from "./actions";

const initialState: SignInState = {
    error: null,
    email: "",
};

export function SignInForm() {
    const [state, formAction, isPending] = useActionState(signInAction, initialState);

    return (
        <form
            action={formAction}
            className="mx-auto mt-10 flex w-80 flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg"
        >
            <h2 className="text-center text-2xl font-bold text-gray-900">Login</h2>

            {state.error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                    {state.error}
                </p>
            )}

            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                E-Mail
                <input
                    type="email"
                    name="email"
                    defaultValue={state.email ?? ""}
                    placeholder="ash@pallet.town"
                    required
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                Password
                <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    required
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <button
                type="submit"
                disabled={isPending}
                className="mt-2 w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? "Logging in..." : "Login"}
            </button>
            <p className="text-center text-sm text-gray-500">
                No account yet?{" "}
                <Link href="/auth/sign-up" className="font-semibold text-red-500 hover:underline">
                    Sign up
                </Link>
            </p>
        </form>
    );
}