import type { Metadata } from "next";
import { getMessages } from "@/app/i18n";
import { SignInForm } from "./SignInForm";

export function generateMetadata(): Metadata {
    const messages = getMessages();

    return {
        title: messages.auth.logIn,
        description: messages.auth.logInDescription,
    };
}

export default function SignInPage() {
    const { auth } = getMessages();

    return (
        <SignInForm
            messages={{
                logIn: auth.logIn,
                loggingIn: auth.loggingIn,
                email: auth.email,
                password: auth.password,
                noAccount: auth.noAccount,
                signUp: auth.signUp,
            }}
        />
    );
}
