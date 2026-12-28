import { Monitor, Moon, Sun } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { strings, type Lang } from '../i18n.ts'

const icons = { auto: Monitor, light: Sun, dark: Moon }
type Theme = keyof typeof icons
const next: Record<Theme, Theme> = {
    auto: 'light',
    light: 'dark',
    dark: 'auto',
}

const subscribe = (onChange: () => void) => {
    window.addEventListener('storage', onChange)
    return () => window.removeEventListener('storage', onChange)
}
const read = (): Theme => {
    const stored = localStorage.getItem('theme')
    return stored === 'light' || stored === 'dark' ? stored : 'auto'
}

/** Kunci 'theme' sama dengan situs utama, jadi pilihannya ikut terbawa. */
export function ThemeSwitcher({ lang }: { lang: Lang }) {
    // 'auto' (ikut sistem) dulu agar sama dengan HTML hasil prerender.
    const theme = useSyncExternalStore(subscribe, read, () => 'auto' as const)
    const t = strings[lang]
    const Icon = icons[theme]

    const cycle = () => {
        localStorage.setItem('theme', next[theme])
        // 'storage' bawaan hanya sampai ke tab lain; index.html juga mendengarkannya.
        window.dispatchEvent(new Event('storage'))
    }

    return (
        <button
            type="button"
            className="btn h-11 min-w-11 gap-2 border-0 px-3 text-sm font-medium"
            onClick={cycle}
            aria-label={`${t.theme}: ${t[theme]}`}
        >
            <Icon className="h-5 w-5" />{' '}
            {/* Menu desktop butuh ruang di md; labelnya kembali di lg. */}
            <span className="hidden lg:inline">{t[theme]}</span>
        </button>
    )
}
