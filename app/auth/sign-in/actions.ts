"use server";

import { auth } from "@/app/lib/auth/server";
import { getMessages } from "@/app/i18n";
import { redirect } from "next/navigation";

export type SignInState = {
  error: string | null;
  email: string;
};

export async function signInAction(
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
      error: error.message || getMessages().auth.invalidCredentials,
      email,
    };
  }

  redirect("/");
}
