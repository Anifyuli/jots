import {
    existsSync,
    globSync,
    mkdirSync,
    readFileSync,
    rmSync,
    writeFileSync,
} from 'node:fs'
import sharp from 'sharp'
import { pages } from '../node_modules/.ssr/entry-server.js'

const swap = (html, from, to) => {
    if (!html.includes(from)) throw new Error(`index.html: ${from} tidak ada`)
    return html.replace(from, () => to)
}

// CSS ditanam di HTML supaya tampilan pertama tidak menunggu unduhan kedua.
const [cssFile] = globSync('dist/assets/index-*.css')
const css = readFileSync(cssFile, 'utf8')
const source = readFileSync('dist/index.html', 'utf8')
const [cssLink] = source.match(/<link[^>]+rel="stylesheet"[^>]*>/) ?? [
    '<link stylesheet>',
]
const template = swap(source, cssLink, `<style>${css}</style>`)
rmSync(cssFile)

// PNG/JPEG di public/img/ disajikan sebagai WebP; yang diubah hanya salinannya di dist/.
const raster = /\.(png|jpe?g)$/i
const images = globSync('dist/img/**/*').filter((file) => raster.test(file))
await Promise.all(
    images.map(async (file) => {
        const webp = file.replace(raster, '.webp')
        const twins = images.filter((f) => f.replace(raster, '.webp') === webp)
        if (existsSync(webp) || twins.length > 1)
            throw new Error(`${file}: ada gambar lain bernama sama`)
        // toFile membuang metadata (termasuk lokasi GPS), jadi putar sesuai EXIF dulu.
        await sharp(file).autoOrient().webp({ quality: 82 }).toFile(webp)
        rmSync(file)
    })
)
const toWebp = (html) =>
    html.replace(/(="\/jots\/img\/[^"]+)\.(?:png|jpe?g)"/gi, '$1.webp"')

const all = await pages()
for (const { lang, path, head, html } of all) {
    const dir = path.replace('/jots/', 'dist/')
    let page = swap(template, '<html lang="en">', `<html lang="${lang}">`)
    page = swap(page, '<title>Jots | Anifyuli</title>', head)
    page = swap(
        page,
        '<div id="root"></div>',
        `<div id="root">${toWebp(html)}</div>`
    )
    for (const [, src] of page.matchAll(/="\/jots\/(img\/[^"]+)"/g))
        if (!existsSync(`dist/${decodeURI(src)}`))
            throw new Error(`${path}: gambar ${src} tidak ditemukan`)
    mkdirSync(dir, { recursive: true })
    writeFileSync(`${dir}index.html`, page)
}
const urls = all.map(
    ({ path }) => `<url><loc>https://anifyuli.github.io${path}</loc></url>`
)
writeFileSync(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
)
console.log(`prerendered ${all.length} pages, ${images.length} images to WebP`)
