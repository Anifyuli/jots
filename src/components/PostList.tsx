import { Pin, Search } from 'lucide-react'
import { useState } from 'react'
import { formatDate, langName, pagePath, strings, type Lang } from '../i18n.ts'
import { listPosts } from '../posts.ts'

export function PostList({ lang }: { lang: Lang }) {
    const t = strings[lang]
    const [query, setQuery] = useState('')
    const all = listPosts(lang)
    // ponytail: hanya judul dan deskripsi; pakai indeks isi (mis. Pagefind) kalau tulisannya sudah banyak.
    const words = query.toLowerCase().split(/\s+/)
    const items = all
        .filter((post) => {
            const text = `${post.title} ${post.description}`.toLowerCase()
            return words.every((word) => text.includes(word))
        })
        .sort((a, b) => +b.pinned - +a.pinned)
    return (
        <>
            <h1 className="text-4xl lg:text-5xl">Jots</h1>
            <p className="mt-3 mb-7 text-lg text-muted lg:text-xl">
                {t.tagline}
            </p>
            <label className="mb-4 flex h-12 max-w-md items-center gap-3 rounded-full bg-base-100 px-5 focus-within:outline-3 focus-within:outline-accent">
                <Search className="h-5 w-5" />
                <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label={t.search}
                    placeholder={t.search}
                    className="min-w-0 flex-1 outline-none placeholder:text-muted"
                />
            </label>
            <p role="status">
                {!items.length && (all.length ? t.noMatch : t.empty)}
            </p>
            <ul className="grid gap-3 sm:gap-4 lg:grid-cols-2">
                {items.map((post) => (
                    <li key={post.slug}>
                        <a
                            href={pagePath(post.lang, post.slug)}
                            hrefLang={post.lang}
                            className="flex h-full flex-col rounded-2xl bg-base-100 px-5 py-5 transition-colors hover:bg-container sm:px-6"
                        >
                            <span className="flex items-center justify-between gap-3 text-sm text-muted">
                                <time dateTime={post.date}>
                                    {formatDate(post.date, lang)}
                                </time>
                                {post.pinned && (
                                    <span className="mr-auto flex items-center gap-1">
                                        <Pin className="h-4 w-4" /> {t.pinned}
                                    </span>
                                )}
                                {post.lang !== lang && (
                                    <span className="rounded-full bg-base-300 px-3 py-0.5">
                                        {langName[post.lang]}
                                    </span>
                                )}
                            </span>
                            <h2 className="mt-2 text-2xl" lang={post.lang}>
                                {post.title}
                            </h2>
                            <span className="mt-2 text-muted" lang={post.lang}>
                                {post.description}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </>
    )
}
