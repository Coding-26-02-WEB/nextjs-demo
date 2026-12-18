"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { MessageCatalog } from "@/app/i18n";

type ErrorMessages = Pick<MessageCatalog["errors"], "heading" | "description" | "retry">;

const ErrorMessagesContext = createContext<ErrorMessages | null>(null);

export default function ErrorMessagesProvider({ messages, children }: {
    messages: ErrorMessages;
    children: ReactNode;
}) {
    return (
        <ErrorMessagesContext.Provider value={messages}>
            {children}
        </ErrorMessagesContext.Provider>
    );
}

export function useErrorMessages(): ErrorMessages {
    const messages = useContext(ErrorMessagesContext);

    if (!messages) {
        throw new Error("Missing ErrorMessagesProvider.");
    }

    return messages;
}
