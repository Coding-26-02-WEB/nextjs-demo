import type { Metadata } from "next";
import { defaultLocale, getMessages } from "@/app/i18n";
import { SignInForm } from "./SignInForm";
import { signInAction } from "./actions";

export function generateMetadata(): Metadata {
    const messages = getMessages();

    return {
        title: messages.auth.logIn,
        description: messages.auth.logInDescription,
    };
}

export default function SignInPage() {
    const locale = defaultLocale;
    const { auth } = getMessages(locale);

    return (
        <SignInForm
            action={signInAction.bind(null, locale)}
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
