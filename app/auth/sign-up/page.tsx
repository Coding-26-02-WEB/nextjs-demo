import { SignUpForm } from "./SignUpForm";
import { Metadata } from "next";
import { getMessages } from "@/app/i18n";

export function generateMetadata(): Metadata {
    const messages = getMessages();

    return {
        title: messages.auth.signUp,
        description: messages.auth.signUpDescription,
    };
}

export default function SignUpPage() {
    const { auth } = getMessages();

    return (
        <SignUpForm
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
