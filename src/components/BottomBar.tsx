import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { pagePath, strings, type Lang } from '../i18n.ts'
import { listPosts, type Post } from '../posts.ts'

const bar =
    'floating bottom-0 flex h-18 items-center justify-between gap-2 px-4 text-sm md:h-16 short:h-14'
const pill =
    'flex h-11 items-center rounded-full bg-container px-3 sm:px-4 whitespace-nowrap'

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
            className={`btn btn-circle h-11 w-11 btn-sm ${dir < 0 ? 'border-0' : 'btn-primary'}`}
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
                <p className={pill}>&copy; {year} Anifyuli</p>
                <a
                    className="btn h-11 border-0 px-4 text-sm font-medium"
                    href="https://github.com/Anifyuli/jots"
                >
                    {t.source}
                </a>
            </footer>
        )
    const items = listPosts(lang)
    const i = items.indexOf(post)
    return (
        <nav aria-label="Jots" className={bar}>
            <div className="flex flex-1">
                <p className={`${pill} tabular-nums`}>
                    {i + 1} / {items.length}
                </p>
            </div>
            <div className="flex gap-1">
                <Step post={items[i - 1]} label={t.newer} dir={-1} />
                <Step post={items[i + 1]} label={t.older} dir={1} />
            </div>
            <div className="flex flex-1 justify-end">
                <a
                    className="btn h-11 border-0 px-3 text-sm font-medium max-[359px]:hidden sm:px-4"
                    href={pagePath(lang)}
                >
                    {t.all}
                </a>
            </div>
        </nav>
    )
}
