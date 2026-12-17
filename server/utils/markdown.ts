import MarkdownIt from 'markdown-it'
import TurndownService from 'turndown'
import { fromQuillHtml } from './quillHtml'

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' })
// html: false, so raw HTML stored in an article is shown as text rather than executed.
const markdown = new MarkdownIt({ html: false })

export const htmlToMarkdown = (html: string): string => turndown.turndown(fromQuillHtml(html))
export const markdownToHtml = (source: string): string => markdown.render(source)
