"use server";

import { auth } from "@/app/lib/auth/server";
import { redirect } from "next/navigation";
import { en } from "@/app/i18n/en";

export type SignUpState = {
    error?: string;
    name?: string;
    email?: string;
};

export async function signUpAction(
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
        console.error(error);
        // Statt throw new Error geben wir den Zustand zurück:
        return {
            error: error.message ?? en.auth.signUpFailed,
            name,
            email,
        };
    }

    redirect("/");
}