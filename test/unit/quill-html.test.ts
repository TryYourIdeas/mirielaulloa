import { describe, it, expect } from 'vitest'
import { htmlToMarkdown, markdownToHtml } from '../../server/utils/markdown'

const item = (kind: string, text: string, level = 0) =>
  `<li data-list="${kind}"${level ? ` class="ql-indent-${level}"` : ''}><span class="ql-ui" contenteditable="false"></span>${text}</li>`
const squash = (html: string) => html.replace(/\n/g, '')

describe('lists indented in the editor', () => {
  it('stay nested through Markdown', () => {
    const editor = `<ol>${item('bullet', 'a')}${item('bullet', 'b', 1)}${item('ordered', 'c', 2)}${item('bullet', 'd')}</ol>`
    expect(squash(markdownToHtml(htmlToMarkdown(editor))))
      .toBe('<ul><li>a<ul><li>b<ol><li>c</li></ol></li></ul></li><li>d</li></ul>')
  })

  it('keep an item indented with no parent as a plain item', () => {
    expect(squash(markdownToHtml(htmlToMarkdown(`<ol>${item('bullet', 'a', 2)}</ol>`)))).toBe('<ul><li>a</li></ul>')
  })
})
