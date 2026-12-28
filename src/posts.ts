import type { Meta } from '../scripts/posts.ts'
import { langs, origin, pagePath, type Lang } from './i18n.ts'

export type Post = Meta & { slug: string; lang: Lang }

const metas = import.meta.glob<Meta>('../posts/*.md', {
    eager: true,
    query: '?meta',
    import: 'default',
})
const bodies = import.meta.glob<string>('../posts/*.md', {
    query: '?html',
    import: 'default',
})

export const posts: Post[] = Object.entries(metas).map(([path, meta]) => {
    // posts/<slug>.<bahasa>.md
    const [slug, lang, ...rest] = path.split('/').pop()!.split('.')
    if (
        !langs.includes(lang as Lang) ||
        rest.length !== 1 ||
        !/^[a-z0-9-]+$/.test(slug) ||
        langs.includes(slug as Lang)
    )
        throw new Error(`${path}: nama harus <slug>.<${langs.join('|')}>.md`)
    return { ...meta, slug, lang: lang as Lang }
})

export const findPost = (slug: string, lang: Lang) =>
    posts.find((p) => p.slug === slug && p.lang === lang)

export const loadBody = ({ slug, lang }: Post) =>
    bodies[`../posts/${slug}.${lang}.md`]()

/** Satu entri per tulisan, terbaru dulu: versi bahasa ini kalau ada, kalau tidak versi lain. */
export const listPosts = (lang: Lang) =>
    [...new Set(posts.map((p) => p.slug))]
        .map(
            (slug) =>
                findPost(slug, lang) ?? posts.find((p) => p.slug === slug)!
        )
        .sort(
            (a, b) =>
                b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
        )

/** Versi yang ditulis sendiri kalau ada, kalau tidak lewat Google Translate. */
export function translation(post: Post, lang: Lang) {
    if (findPost(post.slug, lang))
        return { href: pagePath(lang, post.slug), machine: false }
    const query = new URLSearchParams({
        sl: post.lang,
        tl: lang,
        u: origin + pagePath(post.lang, post.slug),
    })
    return {
        href: `https://translate.google.com/translate?${query}`,
        machine: true,
    }
}
