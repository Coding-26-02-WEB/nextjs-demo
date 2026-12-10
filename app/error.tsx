"use client"

export default function Error({ error, retry }: { error: Error, retry: () => void }) {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
            <h2 className="text-3xl font-bold">Ein Fehler ist aufgetreten...</h2>
            <p className="text-lg font-medium">{error.message}</p>
            <button onClick={() => retry()}>Nochmal probieren</button>
        </div>
    )
}