import Link from "next/link";
import { en } from "@/app/i18n/en";

export default function NotFound() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <p className="text-lg font-medium">{en.errors.pageNotFound}</p>
            <Link href="/" className="underline underline-offset-4">
                {en.errors.backToHome}
            </Link>
        </div>
    )
}