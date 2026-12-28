import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import { parsePath } from './i18n.ts'
import './index.css'
import { findPost, loadBody } from './posts.ts'

const root = document.getElementById('root')!
const { lang, slug } = parsePath(location.pathname)
const post = slug ? findPost(slug, lang) : undefined
// Hasil build sudah berisi tulisannya; `vite dev` tidak melakukan prerender.
const html =
    document.getElementById('body')?.innerHTML ??
    (post && (await loadBody(post)))

const app = (
    <StrictMode>
        <App lang={lang} post={post} html={html} />
    </StrictMode>
)
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
