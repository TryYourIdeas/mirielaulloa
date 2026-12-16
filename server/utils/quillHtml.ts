import { fromHtml } from 'hast-util-from-html'
import { toHtml } from 'hast-util-to-html'
import type { Element, ElementContent, Root, RootContent } from 'hast'

const isElement = (node: RootContent): node is Element => node.type === 'element'
const hasClass = (node: Element, name: string) => ((node.properties.className as string[] | undefined) ?? []).includes(name)
const textOf = (node: ElementContent): string =>
  node.type === 'text' ? node.value : node.type === 'element' ? node.children.map(textOf).join('') : ''

const element = (tagName: string, children: ElementContent[]): Element => ({ type: 'element', tagName, properties: {}, children })

/** Quill 2 writes every list as <ol> with the real kind on each item; split it back into <ul> and <ol>. */
function splitList(list: Element): Element[] {
  const lists: Element[] = []
  for (const item of list.children.filter(isElement)) {
    const tag = item.properties.dataList === 'bullet' ? 'ul' : 'ol'
    item.children = item.children.filter((child) => !(child.type === 'element' && hasClass(child, 'ql-ui')))
    if (lists.at(-1)?.tagName !== tag) lists.push(element(tag, []))
    lists.at(-1)!.children.push(item)
  }
  return lists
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
