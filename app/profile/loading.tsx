import { en } from "@/app/i18n/en";

export default function Loading() {
    return (
        <div className="flex flex-1 items-center justify-center">
            <p className="text-lg font-medium">{en.profile.loading}</p>
        </div>
    )
}
