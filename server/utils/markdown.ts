import MarkdownIt from 'markdown-it'
import TurndownService from 'turndown'

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-' })
// html: false, so raw HTML stored in an article is shown as text rather than executed.
const markdown = new MarkdownIt({ html: false })

export const htmlToMarkdown = (html: string): string => turndown.turndown(html)
export const markdownToHtml = (source: string): string => markdown.render(source)
