import Link from "next/link";
import { auth } from "@/app/lib/auth/server";
import { redirect } from "next/navigation";
import { en } from "@/app/i18n/en";

export default function SignUpPage() {
    async function onSubmit(formData: FormData) {
        "use server";
        const { error } = await auth.signUp.email({
            name: String(formData.get("name")),
            email: String(formData.get("email")),
            password: String(formData.get("password")),
        })
        if (error) {
            console.error(error);
            throw new Error(`Sign-up failed: ${error.message}`)
        }

        redirect("/")
    }

    return (
        <form
            action={onSubmit}
            className="mx-auto mt-10 flex w-80 flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg"
        >
            <h2 className="text-center text-2xl font-bold text-gray-900">{en.auth.signUp}</h2>
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {en.auth.name}
                <input
                    type="text"
                    name="name"
                    placeholder="Ash Ketchum"
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {en.auth.email}
                <input
                    type="email"
                    name="email"
                    placeholder="ash@pallet.town"
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                {en.auth.password}
                <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    className="rounded-lg border border-gray-300 px-3 py-2 font-normal text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                />
            </label>
            <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
                {en.auth.createAccount}
            </button>
            <p className="text-center text-sm text-gray-500">
                {en.auth.alreadyHaveAccount}{" "}
                <Link href="/auth/sign-in" className="font-semibold text-red-500 hover:underline">
                    {en.auth.logIn}
                </Link>
            </p>
        </form>
    )
}
