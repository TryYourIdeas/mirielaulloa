import { describe, it, expect } from 'vitest'
import { parseArticleInput, slugify } from '../../shared/utils/article'
import { htmlToMarkdown, markdownToHtml } from '../../server/utils/markdown'

const valid = { title: 'a', slug: 'a', bodyHtml: '<p>x</p>' }

describe('slugify', () => {
  it('keeps accented letters as their plain form', () => {
    expect(slugify('  Geología del Litio: ¿qué sigue? ')).toBe('geologia-del-litio-que-sigue')
  })
})

describe('parseArticleInput', () => {
  it('fills the defaults', () => {
    expect(parseArticleInput(valid)).toEqual({
      ok: true,
      value: { ...valid, description: null, image: null, author: null, category: 'news', status: 'draft' },
    })
  })

  it.each([
    ['an empty editor', { bodyHtml: '<p><br></p>' }],
    ['a slug with spaces', { slug: 'Mal Slug' }],
    ['an unknown category', { category: 'zzz' }],
    ['a missing title', { title: '  ' }],
    ['a non-text title', { title: 5 }],
  ])('rejects %s', (_name, change) => {
    expect(parseArticleInput({ ...valid, ...change }).ok).toBe(false)
  })

  it('accepts a body that is only an image', () => {
    expect(parseArticleInput({ ...valid, bodyHtml: '<p><img src="https://x.com/a.png"></p>' }).ok).toBe(true)
  })

  it('rejects no body at all', () => {
    expect(parseArticleInput(null).ok).toBe(false)
  })
})

describe('HTML and Markdown', () => {
  it('survives repeated saves without losing structure', () => {
    const md = '## Título\n\n- uno\n- dos\n\n[enlace](https://x.com) **negrita**'
    const once = htmlToMarkdown(markdownToHtml(md))
    expect(htmlToMarkdown(markdownToHtml(once))).toBe(once)
    for (const part of ['## Título', 'uno', '[enlace](https://x.com)', '**negrita**']) expect(once).toContain(part)
  })

  it('keeps the lists and code blocks the editor produces', () => {
    const item = (kind: string, text: string) => `<li data-list="${kind}"><span class="ql-ui" contenteditable="false"></span>${text}</li>`
    const html = `<ol>${item('bullet', 'uno')}${item('bullet', 'dos')}${item('ordered', 'primero')}${item('ordered', 'segundo')}</ol>`
      + '<div class="ql-code-block-container"><div class="ql-code-block">a = 1</div><div class="ql-code-block">b = 2</div></div>'
    const md = htmlToMarkdown(html)
    expect(md).toMatch(/^-\s+uno\n-\s+dos/m)
    expect(md).toMatch(/^1\.\s+primero\n2\.\s+segundo/m)
    expect(md).toContain('```\na = 1\nb = 2\n```')
  })

  it('does not pass raw HTML through to the editor', () => {
    expect(markdownToHtml('<script>alert(1)</script>')).not.toContain('<script>')
  })
})
