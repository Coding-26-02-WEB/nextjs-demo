"use client"
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth/client";

export default function LogoutButton({ label, redirectTo, className }: {
    label: string;
    redirectTo: string;
    className?: string;
}) {
    const router = useRouter();

    async function handleLogout() {
        await authClient.signOut();
        router.replace(redirectTo);
        router.refresh();
    }

    return (
        <button type="button" onClick={handleLogout} className={`cursor-pointer ${className ?? ""}`}>
            {label}
        </button>
    )
}
