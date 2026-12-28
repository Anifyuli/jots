import { CircleUser, FolderCode, Github, Mail, NotebookPen } from 'lucide-react'
import { base, pagePath, portfolio, strings, type Lang } from '../i18n.ts'
import type { Post } from '../posts.ts'
import { LangSwitcher } from './LangSwitcher.tsx'
import { ThemeSwitcher } from './ThemeSwitcher.tsx'

const links = [
    { key: 'about', Icon: CircleUser },
    { key: 'projects', Icon: FolderCode },
    { key: 'contact', Icon: Mail },
] as const

const item =
    'btn h-10 gap-1.5 btn-ghost px-2.5 text-sm font-medium lg:gap-2 lg:px-4'

export function Navbar({ lang, post }: { lang: Lang; post?: Post }) {
    const { nav } = strings[lang]
    return (
        <header className="flex h-16 items-center justify-between px-4 sm:px-6 short:h-12">
            <a href={portfolio(lang)}>
                <img
                    src={`${base}svg/Anifyuli.svg`}
                    alt="Anifyuli"
                    width={184}
                    height={47}
                    className="h-7 w-auto sm:h-8"
                />
            </a>
            <div className="flex items-center sm:gap-1">
                <nav className="hidden gap-1 md:flex">
                    <a
                        href={pagePath(lang)}
                        aria-current={post ? 'true' : 'page'}
                        className={`${item} bg-container text-on-container`}
                    >
                        <NotebookPen className="h-5 w-5" /> {nav.blog}
                    </a>
                    {links.map(({ key, Icon }) => (
                        <a
                            key={key}
                            href={`${portfolio(lang)}#${key}`}
                            className={item}
                        >
                            <Icon className="h-5 w-5" /> {nav[key]}
                        </a>
                    ))}
                </nav>
                <a
                    href="https://github.com/Anifyuli"
                    target="_blank"
                    rel="me noopener"
                    aria-label="GitHub"
                    className="btn hidden btn-circle h-11 w-11 btn-ghost sm:inline-flex"
                >
                    <Github className="h-5 w-5" />
                </a>
                <LangSwitcher lang={lang} post={post} />
                <ThemeSwitcher lang={lang} />
            </div>
        </header>
    )
}
