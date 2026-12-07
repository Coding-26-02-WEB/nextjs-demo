import Link from "next/link";

export default async function BlogPage() {

    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts: { id: number, title: string }[] = await res.json();

    return (
        <main className="mx-auto w-full max-w-2xl px-6 py-12">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Blog
            </h2>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                {posts.length} posts
            </p>

            <ul className="mt-8 space-y-3">
                {posts.map(post => (
                    <li key={post.id}>
                        <Link
                            href={`/blog/${post.id}`}
                            className="group flex items-center gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                        >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                                {post.id}
                            </span>
                            <span className="flex-1 font-medium text-zinc-800 first-letter:uppercase dark:text-zinc-100">
                                {post.title}
                            </span>
                            <span className="text-zinc-400 transition-transform group-hover:translate-x-1 dark:text-zinc-500">
                                →
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    )
}
