import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { pagePath, strings, type Lang } from '../i18n.ts'
import { listPosts, type Post } from '../posts.ts'

const bar =
    'flex h-16 items-center justify-between gap-2 px-4 text-sm text-muted sm:px-6 short:h-12'

function Step({
    post,
    label,
    dir,
}: {
    post?: Post
    label: string
    dir: -1 | 1
}) {
    const Icon = dir < 0 ? ChevronLeft : ChevronRight
    if (!post) return <span className="h-11 w-11" />
    return (
        <a
            href={pagePath(post.lang, post.slug)}
            aria-label={`${label}: ${post.title}`}
            title={post.title}
            className={`btn btn-circle h-11 w-11 btn-sm ${dir < 0 ? 'btn-ghost' : 'btn-primary'}`}
        >
            <Icon />
        </a>
    )
}

declare const __BUILD_YEAR__: number

/** Tahun saat build dulu agar cocok dengan HTML-nya, lalu tahun di browser pembaca. */
const useYear = () =>
    useSyncExternalStore(
        () => () => {},
        () => new Date().getFullYear(),
        () => __BUILD_YEAR__
    )

export function BottomBar({ lang, post }: { lang: Lang; post?: Post }) {
    const t = strings[lang]
    const year = useYear()
    if (!post)
        return (
            <footer className={bar}>
                <p>&copy; {year} Anifyuli</p>
                <a className="link" href="https://github.com/Anifyuli/jots">
                    {t.source}
                </a>
            </footer>
        )
    const items = listPosts(lang)
    const i = items.indexOf(post)
    return (
        <nav aria-label={t.nav.blog} className={bar}>
            <p className="w-24 tabular-nums">
                {i + 1} / {items.length}
            </p>
            <div className="flex gap-1">
                <Step post={items[i - 1]} label={t.newer} dir={-1} />
                <Step post={items[i + 1]} label={t.older} dir={1} />
            </div>
            <a className="w-24 link text-right" href={pagePath(lang)}>
                {t.all}
            </a>
        </nav>
    )
}
