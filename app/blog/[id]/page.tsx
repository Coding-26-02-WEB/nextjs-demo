import Link from "next/link";

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const post: { id: number, title: string, body: string } = await res.json();

    return (
        <main className="mx-auto w-full max-w-2xl px-6 py-12">
            <Link
                href="/blog"
                className="text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
                ← Back to all posts
            </Link>

            <article className="mt-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <span className="inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold tracking-wide text-zinc-600 uppercase dark:bg-zinc-800 dark:text-zinc-300">
                    Post #{post.id}
                </span>

                <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-zinc-900 first-letter:uppercase dark:text-zinc-50">
                    {post.title}
                </h2>

                <p className="mt-6 text-lg leading-relaxed whitespace-pre-line text-zinc-700 first-letter:uppercase dark:text-zinc-300">
                    {post.body}
                </p>
            </article>
        </main>
    )
}
