import { formatDate, langName, pagePath, strings, type Lang } from '../i18n.ts'
import { listPosts } from '../posts.ts'

export function PostList({ lang }: { lang: Lang }) {
    const t = strings[lang]
    const items = listPosts(lang)
    return (
        <>
            <h1 className="text-4xl lg:text-5xl">Jots</h1>
            <p className="mt-3 mb-7 text-lg text-muted lg:text-xl">
                {t.tagline}
            </p>
            {!items.length && <p>{t.empty}</p>}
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
