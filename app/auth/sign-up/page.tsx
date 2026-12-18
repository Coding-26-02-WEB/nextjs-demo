import { SignUpForm } from "./SignUpForm";
import { Metadata } from "next";
import { en } from "@/app/i18n/en";

export const metadata: Metadata = {
    title: en.auth.signUp,
    description: en.auth.signUpDescription,
};
export default function SignUpPage() {
    return (
        <SignUpForm />
    )
}