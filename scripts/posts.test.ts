import assert from 'node:assert/strict'
import test from 'node:test'
import { parsePost } from './posts.ts'

const post = (date: string) =>
    `---\ntitle: Go: a tour\ndescription: x\ndate: ${date}\n---\n\n# Hi\n\n---\n`

test('frontmatter', () => {
    const { meta, body } = parsePost(post('2026-12-28'), 'a.md')
    assert.equal(meta.title, 'Go: a tour')
    assert.equal(body, '\n# Hi\n\n---\n')
    assert.throws(() => parsePost(post('2026-02-31'), 'a.md'), /date/)
    assert.throws(() => parsePost(post('kemarin'), 'a.md'), /date/)
    assert.throws(() => parsePost(post(''), 'a.md'), /date/)
    assert.throws(() => parsePost('# Hi', 'a.md'), /frontmatter/)
})
