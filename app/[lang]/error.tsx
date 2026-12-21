"use client"

import { useErrorMessages } from "@/app/i18n/ErrorMessagesProvider";

export default function Error({ retry }: { retry: () => void }) {
    const messages = useErrorMessages();

    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
            <h2 className="text-3xl font-bold">{messages.heading}</h2>
            <p className="text-lg font-medium">{messages.description}</p>
            <button
                type="button"
                onClick={() => retry()}
                className="mt-4 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 dark:focus-visible:outline-zinc-100"
            >
                {messages.retry}
            </button>
        </div>
    )
}
