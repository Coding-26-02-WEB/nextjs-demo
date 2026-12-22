"use client";

export default function CryButton({ src, label }: { src: string; label: string }) {
    function play() {
        const audio = new Audio(src);
        // Some browsers cannot play .ogg; ignore the rejected promise instead of crashing.
        audio.play().catch(() => {});
    }

    return (
        <button
            type="button"
            onClick={play}
            className="mb-4 w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2 font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
        >
            {label}
        </button>
    );
}
