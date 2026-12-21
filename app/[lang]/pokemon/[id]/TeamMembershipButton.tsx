"use client";

import { useActionState } from "react";

type TeamMembershipButtonProps = {
    action: (isInTeam: boolean, formData: FormData) => Promise<boolean>;
    isInTeam: boolean;
    messages: {
        addToTeam: string;
        addingToTeam: string;
        alreadyInTeam: string;
    };
};

export default function TeamMembershipButton({
    action,
    isInTeam: initialIsInTeam,
    messages,
}: TeamMembershipButtonProps) {
    const [isInTeam, formAction, isPending] = useActionState(action, initialIsInTeam);

    return (
        <span>
            <div className="mb-4">
            <form action={formAction}>
                <button
                    type="submit"
                    disabled={isInTeam || isPending}
                    aria-live="polite"
                    className="w-full cursor-pointer rounded-lg bg-red-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                >{messages.addToTeam}
                </button>
            </form>

            {isPending ? (
                <p className="text-sm text-gray-500">{messages.addingToTeam}</p>
            ) : ""}

            {isInTeam ? 
                <p className="text-sm text-gray-500">{messages.alreadyInTeam}</p>
            : ""}
            </div>
         </span>
    );
}
