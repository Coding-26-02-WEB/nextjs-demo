import { SignUpForm } from "./SignUpForm";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Registrieren",
    description: "Fenster zur Registrierung",
};
export default function SignUpPage() {
    return (
        <SignUpForm />
    )
}