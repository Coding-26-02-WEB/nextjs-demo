import type { Metadata } from "next";
import { getRouteContext } from "@/app/i18n/routeContext";
import { SignInForm } from "./SignInForm";
import { signInAction } from "./actions";

export async function generateMetadata(): Promise<Metadata> {
    const { messages } = await getRouteContext();

    return {
        title: messages.auth.logIn,
        description: messages.auth.logInDescription,
    };
}

export default async function SignInPage() {
    const { language, messages: { auth }, routes } = await getRouteContext();

    return (
        <SignInForm
            action={signInAction.bind(null, language)}
            signUpHref={routes.signUp}
            messages={{
                logIn: auth.logIn,
                loggingIn: auth.loggingIn,
                email: auth.email,
                emailPlaceholder: auth.emailPlaceholder,
                password: auth.password,
                noAccount: auth.noAccount,
                signUp: auth.signUp,
            }}
        />
    );
}
