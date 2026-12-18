"use client"
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth/client";

export default function LogoutButton({ label, className }: { label: string; className?: string }) {
    const router = useRouter();

    async function handleLogout() {
        await authClient.signOut();
        router.replace("/");
        router.refresh();
    }

    return (
        <button type="button" onClick={handleLogout} className={`cursor-pointer ${className ?? ""}`}>
            {label}
        </button>
    )
}
