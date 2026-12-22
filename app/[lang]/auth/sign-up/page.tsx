import { SignUpForm } from "./SignUpForm";
import { Metadata } from "next";
import { getRouteContext } from "@/app/i18n/routeContext";
import { signUpAction } from "./actions";

export async function generateMetadata(): Promise<Metadata> {
    const { messages } = await getRouteContext();

    return {
        title: messages.auth.signUp,
        description: messages.auth.signUpDescription,
    };
}

export default async function SignUpPage() {
    const { language, messages: { auth }, routes } = await getRouteContext();

    return (
        <SignUpForm
            action={signUpAction.bind(null, language)}
            signInHref={routes.signIn}
            messages={{
                signUp: auth.signUp,
                name: auth.name,
                namePlaceholder: auth.namePlaceholder,
                email: auth.email,
                emailPlaceholder: auth.emailPlaceholder,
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
