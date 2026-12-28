import { marked } from 'marked'
import type { Plugin } from 'vite'

const fields = ['title', 'description', 'date'] as const
export type Meta = Record<(typeof fields)[number], string>

/** Frontmatter `kunci: nilai` satu baris, bukan YAML penuh. Salah tulis = build gagal. */
export function parsePost(source: string, file: string) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source)
    if (!match) throw new Error(`${file}: frontmatter tidak ada`)
    const entries = match[1].split(/\r?\n/).map((line) => {
        const i = line.indexOf(':')
        return [line.slice(0, i).trim(), line.slice(i + 1).trim()]
    })
    const meta = Object.fromEntries(entries) as Meta
    for (const field of fields)
        if (!meta[field]) throw new Error(`${file}: ${field} belum diisi`)
    const date = new Date(meta.date)
    if (isNaN(+date) || date.toISOString().slice(0, 10) !== meta.date)
        throw new Error(`${file}: date harus tanggal valid YYYY-MM-DD`)
    return { meta, body: match[2] }
}

/** `*.md?meta` untuk daftar, `*.md?html` untuk isi, supaya daftar tidak memuat semua isi. */
export const posts = (): Plugin => ({
    name: 'posts',
    enforce: 'pre',
    transform(source, id) {
        const [file, query] = id.split('?')
        if (!file.endsWith('.md') || !['meta', 'html'].includes(query)) return
        const { meta, body } = parsePost(source, file)
        const data =
            query === 'meta' ? meta : marked.parse(body, { async: false })
        return {
            code: `export default ${JSON.stringify(data)}`,
            map: null,
            moduleType: 'js',
        }
    },
})
