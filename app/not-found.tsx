import { en } from "@/app/i18n/en";

export default function NotFound() {
    return (
        <div className="flex flex-1 items-center justify-center">
            <p className="text-lg font-medium">{en.errors.pageNotFound}</p>
        </div>
    )
}
