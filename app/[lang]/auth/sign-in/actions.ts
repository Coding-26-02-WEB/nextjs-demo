"use server";

import { auth } from "@/app/lib/auth/server";
import { getMessages } from "@/app/i18n";
import { defaultLanguage, isLanguage, languageConfig, type Language } from "@/app/i18n/locales";
import { getRoutes } from "@/app/lib/routes";
import { redirect } from "next/navigation";

export type SignInState = {
  error: string | null;
  email: string;
};

export async function signInAction(
  language: Language,
  _prevState: SignInState,
  formData: FormData
): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const activeLanguage = isLanguage(language) ? language : defaultLanguage;

  const { error } = await auth.signIn.email({
    email,
    password,
  });

  if (error) {
    const { auth: messages } = getMessages(languageConfig[activeLanguage].locale);
    const errorMessage = error.code === "invalid_credentials"
      ? messages.invalidCredentials
      : messages.logInFailed;

    return {
      error: errorMessage,
      email,
    };
  }

  redirect(getRoutes(activeLanguage).home);
}
