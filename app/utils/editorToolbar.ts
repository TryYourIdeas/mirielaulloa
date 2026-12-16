/** Only what Markdown can keep: anything else would vanish on save. */
export const EDITOR_TOOLBAR = [
  [{ header: [2, 3, false] }],
  ['bold', 'italic'],
  [{ list: 'ordered' }, { list: 'bullet' }],
  ['blockquote', 'code-block', 'link'],
  ['clean'],
]

/** What the editor accepts at all, so pasted formatting that would not survive saving is dropped on paste. */
export const EDITOR_FORMATS = ['header', 'bold', 'italic', 'list', 'indent', 'blockquote', 'code', 'code-block', 'link']
