import Image from "next/image";
import Link from "next/link";

export function getPokemonSpriteUrl(id: string | number) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export default function PokemonCard({ id, name }: { id: string | number, name: string }) {
    return (
        <Link href={`/pokemon/${id}`} className="block h-full">
            <article className="h-full rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <Image
                    src={getPokemonSpriteUrl(id)}
                    alt={name}
                    width={96}
                    height={96}
                    className="mx-auto h-24 w-24 object-contain [image-rendering:pixelated]"
                />
                <p className="text-xs text-gray-500">
                    #{String(id).padStart(3, "0")}
                </p>
                <h3 className="mt-1 font-semibold capitalize text-gray-900">
                    {name}
                </h3>
            </article>
        </Link>
    );
}
