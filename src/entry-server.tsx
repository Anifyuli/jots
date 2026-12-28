import { StrictMode } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App, { type Page } from './App.tsx'
import { langs, origin, pagePath, strings } from './i18n.ts'
import { findPost, loadBody, posts } from './posts.ts'

function head({ lang, post }: Page) {
    const { title, description } = post ?? strings[lang]
    const url = origin + pagePath(lang, post?.slug)
    const versions = langs.filter((l) => !post || findPost(post.slug, l))
    return renderToStaticMarkup(
        <>
            <title>{post ? `${title} | Jots` : title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />
            {versions.map((l) => (
                <link
                    key={l}
                    rel="alternate"
                    hrefLang={l}
                    href={origin + pagePath(l, post?.slug)}
                />
            ))}
            <meta property="og:type" content={post ? 'article' : 'website'} />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            {post && (
                <meta property="article:published_time" content={post.date} />
            )}
        </>
    )
}

const render = (page: Page) => ({
    lang: page.lang,
    path: pagePath(page.lang, page.post?.slug),
    head: head(page),
    html: renderToString(
        <StrictMode>
            <App {...page} />
        </StrictMode>
    ),
})

export const pages = async () => [
    ...langs.map((lang) => render({ lang })),
    ...(await Promise.all(
        posts.map(async (post) =>
            render({ lang: post.lang, post, html: await loadBody(post) })
        )
    )),
]
