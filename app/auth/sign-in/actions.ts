"use server";

import { auth } from "@/app/lib/auth/server";
import { getMessages, type Locale } from "@/app/i18n";
import { routes } from "@/app/lib/routes";
import { redirect } from "next/navigation";

export type SignInState = {
  error: string | null;
  email: string;
};

export async function signInAction(
  locale: Locale,
  _prevState: SignInState,
  formData: FormData
): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const { error } = await auth.signIn.email({
    email,
    password,
  });

  if (error) {
    return {
      error: error.message || getMessages(locale).auth.invalidCredentials,
      email,
    };
  }

  redirect(routes.home);
}
