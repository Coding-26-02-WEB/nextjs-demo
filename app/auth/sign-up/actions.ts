"use server";

import { auth } from "@/app/lib/auth/server";
import { redirect } from "next/navigation";
import { getMessages, type Locale } from "@/app/i18n";
import { routes } from "@/app/lib/routes";

export type SignUpState = {
    error?: string;
    name?: string;
    email?: string;
};

export async function signUpAction(
    locale: Locale,
    _prevState: SignUpState,
    formData: FormData
): Promise<SignUpState> {
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const { error } = await auth.signUp.email({
        name,
        email,
        password,
    });

    if (error) {
        const messages = getMessages(locale);
        console.error(error);
        // Statt throw new Error geben wir den Zustand zurück:
        return {
            error: error.message ?? messages.auth.signUpFailed,
            name,
            email,
        };
    }

    redirect(routes.home);
}
