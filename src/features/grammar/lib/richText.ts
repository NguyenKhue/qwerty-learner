// The small markup of grammar theory text: paragraphs on blank lines, a block of "- " lines is a list, **bold**, _italic_.

export type RichBlock = { kind: 'paragraph'; lines: string[] } | { kind: 'list'; items: string[] }
export type InlineRun = { text: string; style: 'plain' | 'bold' | 'italic' }

export function parseRichText(text: string): RichBlock[] {
  return text
    .split(/\n\s*\n/)
    .map((block) => block.split('\n').filter((line) => line.trim() !== ''))
    .filter((lines) => lines.length > 0)
    .map((lines) =>
      lines.every((line) => /^\s*- /.test(line))
        ? { kind: 'list', items: lines.map((line) => line.replace(/^\s*- /, '')) }
        : { kind: 'paragraph', lines },
    )
}

const INLINE = /\*\*(.+?)\*\*|(?<![\p{L}\p{N}_])_([^_\n]+?)_(?![\p{L}\p{N}_])/gu

export function parseInline(text: string): InlineRun[] {
  const runs: InlineRun[] = []
  let last = 0
  for (const match of text.matchAll(INLINE)) {
    const start = match.index ?? 0
    if (start > last) runs.push({ text: text.slice(last, start), style: 'plain' })
    runs.push(match[1] !== undefined ? { text: match[1], style: 'bold' } : { text: match[2], style: 'italic' })
    last = start + match[0].length
  }
  if (last < text.length) runs.push({ text: text.slice(last), style: 'plain' })
  return runs
}
