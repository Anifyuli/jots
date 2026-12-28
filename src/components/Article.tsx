import { ArrowLeft, Languages } from 'lucide-react'
import { formatDate, langs, pagePath, strings } from '../i18n.ts'
import { translation, type Post } from '../posts.ts'

export function Article({ post, html }: { post: Post; html: string }) {
    const { lang } = post
    return (
        <article className="mx-auto w-full max-w-3xl">
            <a
                href={pagePath(lang)}
                className="inline-flex items-center gap-2 py-2 font-medium hover:underline"
            >
                <ArrowLeft className="h-5 w-5" /> {strings[lang].all}
            </a>
            <h1 className="mt-4 text-4xl lg:text-5xl">{post.title}</h1>
            <p className="mt-4 text-muted">
                <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            </p>
            {/* Ditulis dalam bahasa tujuan supaya dipahami orang yang membutuhkannya. */}
            <ul
                translate="no"
                className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm"
            >
                {langs
                    .filter((l) => l !== lang)
                    .map((l) => {
                        const { href, machine } = translation(post, l)
                        return (
                            <li key={l} lang={l}>
                                <a
                                    href={href}
                                    hrefLang={l}
                                    rel={machine ? 'nofollow' : undefined}
                                    className="inline-flex items-center gap-1.5 py-1 underline underline-offset-4"
                                >
                                    <Languages className="h-4 w-4" />
                                    {strings[l].read}
                                    {machine && ` (${strings[l].machine})`}
                                </a>
                            </li>
                        )
                    })}
            </ul>
            <div
                id="body"
                className="prose mt-7 max-w-none rounded-box bg-base-100 px-5 py-6 wrap-break-word sm:px-9 sm:py-8 lg:prose-lg prose-img:rounded-xl"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </article>
    )
}
