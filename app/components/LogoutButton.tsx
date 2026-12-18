"use client"
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth/client";
import { en } from "@/app/i18n/en";

export default function LogoutButton({ className }: { className?: string }) {
    const router = useRouter();

    async function handleLogout() {
        await authClient.signOut();
        router.replace("/");
        router.refresh();
    }

    return (
        <button type="button" onClick={handleLogout} className={`cursor-pointer ${className ?? ""}`}>
            {en.auth.logOut}
        </button>
    )
}
