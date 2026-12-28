export const langs = ['en', 'id', 'ja'] as const
export type Lang = (typeof langs)[number]
export type Localized<T> = Record<Lang, T>

export const origin = 'https://anifyuli.github.io'
export const base = import.meta.env.BASE_URL
export const langName: Localized<string> = {
    en: 'English',
    id: 'Bahasa Indonesia',
    ja: '日本語',
}

/** Situs utama dan blog memakai awalan bahasa yang sama: '', 'id/', 'ja/'. */
const prefix = (lang: Lang) => (lang === 'en' ? '' : `${lang}/`)
export const portfolio = (lang: Lang) => `${origin}/${prefix(lang)}`
export const pagePath = (lang: Lang, slug?: string) =>
    base + prefix(lang) + (slug ? `${slug}/` : '')

export function parsePath(path: string): { lang: Lang; slug?: string } {
    const parts = path.slice(base.length).split('/').filter(Boolean)
    const lang = langs.find((l) => l !== 'en' && l === parts[0])
    return { lang: lang ?? 'en', slug: parts[lang ? 1 : 0] }
}

const en = {
    title: 'Jots | Anifyuli',
    description:
        'Notes on programming, Linux and open source by Moh. Anif Yuliansyah (Anifyuli).',
    tagline: 'Notes on programming, Linux and open source.',
    nav: {
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        contact: 'Contact',
    },
    all: 'All posts',
    empty: 'No posts yet.',
    search: 'Search posts',
    noMatch: 'No matching posts.',
    pinned: 'Pinned',
    newer: 'Newer post',
    older: 'Older post',
    source: 'Source code',
    language: 'Language',
    // Dipakai untuk membuka versi bahasa ini dari tulisan berbahasa lain.
    read: 'Read in English',
    machine: 'machine translation by Google',
    theme: 'Theme',
    auto: 'System',
    light: 'Light',
    dark: 'Dark',
}

const id: typeof en = {
    title: 'Jots | Anifyuli',
    description:
        'Catatan seputar pemrograman, Linux, dan open source dari Moh. Anif Yuliansyah (Anifyuli).',
    tagline: 'Catatan seputar pemrograman, Linux, dan open source.',
    nav: {
        about: 'Tentang',
        skills: 'Keahlian',
        projects: 'Proyek',
        contact: 'Kontak',
    },
    all: 'Semua tulisan',
    empty: 'Belum ada tulisan.',
    search: 'Cari tulisan',
    noMatch: 'Tidak ada tulisan yang cocok.',
    pinned: 'Disematkan',
    newer: 'Tulisan lebih baru',
    older: 'Tulisan lebih lama',
    source: 'Kode sumber',
    language: 'Bahasa',
    read: 'Baca dalam bahasa Indonesia',
    machine: 'terjemahan mesin Google',
    theme: 'Tema',
    auto: 'Sistem',
    light: 'Terang',
    dark: 'Gelap',
}

const ja: typeof en = {
    title: 'Jots | Anifyuli',
    description:
        'Moh. Anif Yuliansyah(Anifyuli)による、プログラミング、Linux、オープンソースについての覚え書き。',
    tagline: 'プログラミング、Linux、オープンソースについての覚え書き。',
    nav: {
        about: '自己紹介',
        skills: 'スキル',
        projects: '制作物',
        contact: '連絡先',
    },
    all: '記事一覧',
    empty: 'まだ記事がありません。',
    search: '記事を検索',
    noMatch: '該当する記事がありません。',
    pinned: '固定',
    newer: '新しい記事',
    older: '古い記事',
    source: 'ソースコード',
    language: '言語',
    read: '日本語で読む',
    machine: 'Googleによる機械翻訳',
    theme: 'テーマ',
    auto: '自動',
    light: 'ライト',
    dark: 'ダーク',
}

export const strings: Localized<typeof en> = { en, id, ja }

// UTC supaya hasil build dan browser di zona waktu mana pun sama.
export const formatDate = (date: string, lang: Lang) =>
    new Date(date).toLocaleDateString(lang, {
        dateStyle: 'long',
        timeZone: 'UTC',
    })
