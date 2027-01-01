// SPDX-FileCopyrightText: 2027 Daniel Morris <daniel@honestempire.com>
// SPDX-License-Identifier: MIT

import { doc, type AstPath, type Doc } from 'prettier'

import type { YamlNode } from '../ast.ts'
import { isAlign } from '../doc.ts'

const { align, dedent, hardline, literalline, markAsRoot } = doc.builders

/** An explicit indentation indicator is relative to the key or dash, not the root. */
export function printBlockScalar(
  contents: Doc,
  path: AstPath<YamlNode>,
  source: string,
): Doc {
  const { indent, position } = path.node
  const item =
    path.parent?.type === 'sequenceItem' ? path.parent : path.grandparent
  if (
    !indent ||
    !Array.isArray(contents) ||
    (item?.type !== 'mappingItem' && item?.type !== 'sequenceItem')
  ) {
    return contents
  }

  const body = contents.at(-1)
  if (
    !isAlign(body) ||
    body.n !== Number.NEGATIVE_INFINITY ||
    !isAlign(body.contents) ||
    !Array.isArray(body.contents.contents)
  ) {
    return contents
  }

  // Prettier strips a depth-based prefix before aligning to an absolute
  // column. Recover the lines from source, including any significant spaces.
  const prefix = item.position.start.column - 1 + indent
  const lines = source
    .slice(position.start.offset, position.end.offset)
    .replace(/\n$/u, '')
    .split('\n')
    .slice(1)
  const parts: Doc[] = []
  let previous = ''
  for (const line of lines) {
    const text = line.slice(prefix)
    parts.push(previous ? markAsRoot(literalline) : hardline, text)
    previous = text
  }

  // Prettier sometimes includes the document's final newline in the scalar.
  const end = body.contents.contents.at(-1)
  if (isAlign(end) && end.n === Number.NEGATIVE_INFINITY) {
    parts.push(end)
  }

  return contents.with(-1, dedent(align(' '.repeat(indent), parts)))
}
