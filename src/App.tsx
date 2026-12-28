import { useEffect, useRef } from 'react'
import { Article } from './components/Article.tsx'
import { BottomBar } from './components/BottomBar.tsx'
import { Navbar } from './components/Navbar.tsx'
import { Ornament } from './components/Ornament.tsx'
import { Particles } from './components/Particles.tsx'
import { PostList } from './components/PostList.tsx'
import type { Lang } from './i18n.ts'
import type { Post } from './posts.ts'

export interface Page {
    lang: Lang
    post?: Post
    html?: string
}

export default function App({ lang, post, html = '' }: Page) {
    const main = useRef<HTMLElement>(null)
    // Yang bergulir panel ini, bukan halaman; fokuskan agar panah/spasi langsung jalan.
    useEffect(() => main.current!.focus({ preventScroll: true }), [])

    return (
        <div className="grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-base-100 text-base-content">
            <Navbar lang={lang} post={post} />
            <div className="relative mx-2 overflow-hidden rounded-box bg-base-200 sm:mx-4">
                <Particles />
                <Ornament
                    shape={post ? 'cookie' : 'flower'}
                    className="-top-24 -right-24 w-64 lg:-top-40 lg:-right-32 lg:w-[30rem]"
                />
                <Ornament
                    shape={post ? 'pebble' : 'pill'}
                    className="-bottom-20 -left-20 w-48 lg:-bottom-32 lg:-left-28 lg:w-80"
                />
                <main
                    ref={main}
                    tabIndex={-1}
                    className="relative h-full [scrollbar-width:thin] overflow-y-auto outline-none"
                >
                    <div className="mx-auto w-full max-w-6xl px-3 py-8 sm:px-10 lg:px-14 lg:py-12">
                        {post ? (
                            <Article post={post} html={html} />
                        ) : (
                            <PostList lang={lang} />
                        )}
                    </div>
                </main>
            </div>
            <BottomBar lang={lang} post={post} />
        </div>
    )
}
