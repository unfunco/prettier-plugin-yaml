// SPDX-FileCopyrightText: 2027 Daniel Morris <daniel@honestempire.com>
// SPDX-License-Identifier: MIT

import { doc, type AstPath, type Doc } from 'prettier'

import type { YamlNode } from '../ast.ts'

const { dedent, literalline, markAsRoot } = doc.builders

/** Move verbatim lines with their first line, without formatting their contents. */
export function printIgnored(parts: Doc, path: AstPath<YamlNode>): Doc {
  if (!Array.isArray(parts)) {
    return parts
  }

  // Prettier prints the ignored source as [text, literalline, text, ...]
  // alongside separate Docs for comments, tags and anchors.
  const index = parts.findIndex(
    (part) =>
      Array.isArray(part) && part.length > 1 && typeof part[0] === 'string',
  )
  const raw = parts[index]
  if (!Array.isArray(raw)) {
    return parts
  }

  // A block scalar's body is relative to the key or dash, not its header.
  const { node } = path
  const item =
    path.parent?.type === 'sequenceItem' ? path.parent : path.grandparent
  const relativeToItem =
    (node.type === 'blockLiteral' || node.type === 'blockFolded') &&
    (item?.type === 'mappingItem' || item?.type === 'sequenceItem')
  const start = (relativeToItem ? item : node).position.start
  const prefix = ' '.repeat(start.column - 1)
  const newline = markAsRoot(literalline)
  const separator = relativeToItem ? dedent(newline) : newline
  const lines: Doc[] = [raw[0] ?? '']
  for (let i = 2; i < raw.length; i += 2) {
    const line = raw[i]
    if (typeof line !== 'string') {
      return parts
    }

    if (line.length > 0 && line.startsWith(prefix)) {
      lines.push(separator, line.slice(prefix.length))
    } else {
      lines.push(literalline, line)
    }
  }

  return parts.with(index, lines)
}
