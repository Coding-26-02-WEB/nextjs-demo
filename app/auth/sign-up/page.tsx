import { SignUpForm } from "./SignUpForm";
import { Metadata } from "next";
import { defaultLocale, getMessages } from "@/app/i18n";
import { signUpAction } from "./actions";

export function generateMetadata(): Metadata {
    const messages = getMessages();

    return {
        title: messages.auth.signUp,
        description: messages.auth.signUpDescription,
    };
}

export default function SignUpPage() {
    const locale = defaultLocale;
    const { auth } = getMessages(locale);

    return (
        <SignUpForm
            action={signUpAction.bind(null, locale)}
            messages={{
                signUp: auth.signUp,
                name: auth.name,
                email: auth.email,
                password: auth.password,
                signUpPasswordPlaceholder: auth.signUpPasswordPlaceholder,
                creatingAccount: auth.creatingAccount,
                createAccount: auth.createAccount,
                alreadyHaveAccount: auth.alreadyHaveAccount,
                logIn: auth.logIn,
                validation: auth.validation,
            }}
        />
    )
}
