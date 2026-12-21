"use server";

import { auth } from "@/app/lib/auth/server";
import { redirect } from "next/navigation";
import { getMessages } from "@/app/i18n";
import { defaultLanguage, isLanguage, languageConfig, type Language } from "@/app/i18n/locales";
import { getRoutes } from "@/app/lib/routes";

export type SignUpState = {
    error?: string;
    name?: string;
    email?: string;
};

export async function signUpAction(
    language: Language,
    _prevState: SignUpState,
    formData: FormData
): Promise<SignUpState> {
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const activeLanguage = isLanguage(language) ? language : defaultLanguage;

    const { error } = await auth.signUp.email({
        name,
        email,
        password,
    });

    if (error) {
        const { auth: messages } = getMessages(languageConfig[activeLanguage].locale);
        console.error(error);
        return {
            error: error.code === "user_already_exists" ? messages.emailAlreadyInUse : messages.signUpFailed,
            name,
            email,
        };
    }

    redirect(getRoutes(activeLanguage).home);
}
