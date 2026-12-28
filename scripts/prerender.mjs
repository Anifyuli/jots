import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pages } from '../node_modules/.ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const swap = (html, from, to) => {
    if (!html.includes(from)) throw new Error(`index.html: ${from} tidak ada`)
    return html.replace(from, () => to)
}

const all = await pages()
for (const { lang, path, head, html } of all) {
    const dir = path.replace('/jots/', 'dist/')
    let page = swap(template, '<html lang="en">', `<html lang="${lang}">`)
    page = swap(page, '<title>Jots | Anifyuli</title>', head)
    page = swap(page, '<div id="root"></div>', `<div id="root">${html}</div>`)
    mkdirSync(dir, { recursive: true })
    writeFileSync(`${dir}index.html`, page)
}
console.log(`prerendered ${all.length} pages`)
