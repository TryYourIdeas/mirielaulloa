import { fromHtml } from 'hast-util-from-html'
import { toHtml } from 'hast-util-to-html'
import type { Element, ElementContent, Root, RootContent } from 'hast'

const isElement = (node: RootContent): node is Element => node.type === 'element'
const hasClass = (node: Element, name: string) => ((node.properties.className as string[] | undefined) ?? []).includes(name)
const textOf = (node: ElementContent): string =>
  node.type === 'text' ? node.value : node.type === 'element' ? node.children.map(textOf).join('') : ''

const element = (tagName: string, children: ElementContent[]): Element => ({ type: 'element', tagName, properties: {}, children })

const INDENT = /^ql-indent-(\d+)$/
function indentOf(item: Element): number {
  for (const name of (item.properties.className as string[] | undefined) ?? []) {
    const match = INDENT.exec(name)
    if (match) return Number(match[1])
  }
  return 0
}

/**
 * Quill 2 writes every list as one flat <ol>, with the real kind and the indent level on each item;
 * rebuild the nested <ul> and <ol> lists.
 */
function splitList(list: Element): Element[] {
  const roots: Element[] = []
  const open: Element[] = [] // the list being filled at each depth
  for (const item of list.children.filter(isElement)) {
    const tag = item.properties.dataList === 'bullet' ? 'ul' : 'ol'
    const depth = Math.min(indentOf(item), open.length)
    item.children = item.children.filter((child) => !(child.type === 'element' && hasClass(child, 'ql-ui')))
    open.length = Math.min(open.length, depth + 1)
    if (open[depth]?.tagName !== tag) {
      const nested = element(tag, [])
      const parent = open[depth - 1]?.children.at(-1) as Element | undefined
      if (parent) parent.children.push(nested)
      else roots.push(nested)
      open[depth] = nested
    }
    open[depth]!.children.push(item)
  }
  return roots
}

function normalize(node: Root | Element) {
  node.children = (node.children as ElementContent[]).flatMap((child): ElementContent[] => {
    if (child.type !== 'element') return [child]
    if (hasClass(child, 'ql-code-block-container')) {
      const code = child.children.filter((line) => line.type === 'element').map(textOf).join('\n')
      return [element('pre', [element('code', [{ type: 'text', value: code }])])]
    }
    normalize(child)
    if (child.tagName === 'ol' && child.children.some((item) => item.type === 'element' && item.properties.dataList)) return splitList(child)
    return [child]
  })
}

/** Editor markup as ordinary HTML. */
export function fromQuillHtml(html: string): string {
  const tree = fromHtml(html, { fragment: true })
  normalize(tree)
  return toHtml(tree)
}
