import { Languages } from 'lucide-react'
import { langName, langs, pagePath, strings, type Lang } from '../i18n.ts'
import { translation, type Post } from '../posts.ts'

export function LangSwitcher({ lang, post }: { lang: Lang; post?: Post }) {
    return (
        <>
            <button
                type="button"
                popoverTarget="languages"
                aria-label={`${strings[lang].language}: ${langName[lang]}`}
                className="btn btn-circle h-11 w-11 btn-ghost"
            >
                <Languages className="h-5 w-5" />
            </button>
            <ul
                id="languages"
                popover="auto"
                translate="no"
                className="fixed inset-auto top-16 right-4 m-0 w-60 rounded-2xl bg-container p-2 text-on-container shadow-lg short:top-12"
            >
                {langs.map((l) => {
                    const { href, machine } = post
                        ? translation(post, l)
                        : { href: pagePath(l), machine: false }
                    return (
                        <li key={l}>
                            <a
                                href={href}
                                hrefLang={l}
                                lang={l}
                                rel={machine ? 'nofollow' : undefined}
                                aria-current={l === lang ? 'true' : undefined}
                                className={`block rounded-xl px-4 py-3 font-medium hover:bg-base-300 hover:text-base-content ${l === lang ? 'bg-primary text-primary-content' : ''}`}
                            >
                                {langName[l]}
                                {machine && (
                                    <span className="block text-xs font-normal">
                                        {strings[l].machine}
                                    </span>
                                )}
                            </a>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}
