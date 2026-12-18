import Link from "next/link";
import { auth } from "@/app/lib/auth/server";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import { getMessages } from "@/app/i18n";

export function generateMetadata(): Metadata {
    const messages = getMessages();

    return {
        title: messages.auth.logIn,
        description: messages.auth.logInDescription,
    };
}

export default function SignInPage() {
    const messages = getMessages();
    async function onSubmit(formData: FormData) {
        "use server";
        const { error } = await auth.signIn.email({
            email: String(formData.get("email")),
            password: String(formData.get("password")),
        })
        if (error) {
            // TODO: show this to the user (e.g. via useActionState)
            console.error("Sign-in failed:", error.message);
            throw new Error(`Sign-in failed: ${error.message}`)
        }
        redirect("/")
    }

    return (
        <form
            action={onSubmit}
            className="mx-auto mt-10 flex w-80 flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg"
        >
            <h2 className="text-center text-2xl font-bold text-gray-900">{messages.auth.logIn}</h2>
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {messages.auth.email}
                <input
                    type="email"
                    name="email"
                    placeholder="ash@pallet.town"
                    required
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {messages.auth.password}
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
                className="mt-2 w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
                {messages.auth.logIn}
            </button>
            <p className="text-center text-sm text-gray-500">
                {messages.auth.noAccount}{" "}
                <Link href="/auth/sign-up" className="font-semibold text-red-500 hover:underline">
                    {messages.auth.signUp}
                </Link>
            </p>
        </form>
    )
}