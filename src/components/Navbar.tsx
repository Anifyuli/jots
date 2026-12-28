import {
    CircleUser,
    FolderCode,
    Github,
    Mail,
    NotebookPen,
    Wrench,
} from 'lucide-react'
import { pagePath, portfolio, strings, type Lang } from '../i18n.ts'
import type { Post } from '../posts.ts'
import { LangSwitcher } from './LangSwitcher.tsx'
import { ThemeSwitcher } from './ThemeSwitcher.tsx'

// Urutan dan ukurannya harus sama dengan Navbar di Anifyuli.github.io.
const links = [
    { key: 'about', Icon: CircleUser },
    { key: 'skills', Icon: Wrench },
    { key: 'projects', Icon: FolderCode },
    { key: 'contact', Icon: Mail },
] as const

const item =
    'btn h-11 gap-1.5 border-0 px-3 text-sm font-medium lg:gap-2 lg:px-4'

const green = 'text-[light-dark(#79740e,#a9b665)]'

export function Navbar({ lang, post }: { lang: Lang; post?: Post }) {
    const { nav } = strings[lang]
    const current = post ? 'true' : 'page'
    return (
        <header className="floating top-0 flex h-16 items-center justify-between gap-2 px-4 short:h-14">
            <div className="flex flex-1">
                <a
                    href={portfolio(lang)}
                    aria-label="anifyuli@github"
                    className="flex h-11 items-center rounded-full bg-base-100 px-3 font-mono text-[13px] font-bold whitespace-nowrap sm:px-4 sm:text-sm lg:text-base"
                >
                    {/* Prompt yang sama dengan terminal di slide Tentang, host-nya GitHub Pages. */}
                    <span translate="no">
                        <span className={green}>anifyuli</span>@github
                        <span className="hidden lg:inline">
                            {' '}
                            <span className={green}>~</span>&gt;
                            <span className="ml-2 inline-block h-[1.1em] w-[0.55em] bg-accent align-text-bottom" />
                        </span>
                    </span>
                </a>
            </div>
            <nav className="hidden items-center gap-1 md:flex lg:gap-1.5">
                {links.map(({ key, Icon }) => (
                    <a
                        key={key}
                        href={`${portfolio(lang)}#${key}`}
                        className={item}
                    >
                        <Icon className="hidden h-5 w-5 lg:block" /> {nav[key]}
                    </a>
                ))}
                <a
                    href={pagePath(lang)}
                    aria-current={current}
                    className={`${item} btn-primary`}
                >
                    <NotebookPen className="hidden h-5 w-5 lg:block" /> Jots
                </a>
            </nav>
            <div className="flex flex-1 items-center justify-end gap-1 lg:gap-1.5">
                <a
                    href={pagePath(lang)}
                    aria-label="Jots"
                    aria-current={current}
                    className="btn btn-circle h-11 w-11 border-0 btn-primary md:hidden"
                >
                    <NotebookPen className="h-5 w-5" />
                </a>
                <a
                    href="https://github.com/Anifyuli"
                    target="_blank"
                    rel="me noopener"
                    aria-label="GitHub"
                    className="btn hidden btn-circle h-11 w-11 border-0 sm:inline-flex"
                >
                    <Github className="h-5 w-5" />
                </a>
                <LangSwitcher lang={lang} post={post} />
                <ThemeSwitcher lang={lang} />
            </div>
        </header>
    )
}
