// SPDX-FileCopyrightText: 2026 Daniel Morris <daniel@honestempire.com>
// SPDX-License-Identifier: MIT

import type { Doc, ParserOptions } from 'prettier'

import type { YamlNode } from '../ast.ts'

const cloudInitHeaders = new Set([
  'cloud-boothook',
  'cloud-config',
  'cloud-config-archive',
  'cloud-config-jsonp',
  'include',
  'include-once',
  'part-handler',
])

function isHeader(comment: YamlNode, source: string): boolean {
  const { line, offset } = comment.position.start
  // A cloud-init template has a second header identifying the rendered format.
  if (
    offset !== 0 &&
    !(line === 2 && source.startsWith('## template: jinja\n'))
  ) {
    return false
  }

  const text = comment.value ?? ''
  return (
    text.startsWith('!') ||
    text.startsWith('%RAML ') ||
    text === '# template: jinja' ||
    cloudInitHeaders.has(text.trimEnd())
  )
}

/** Prints `#comment` as `# comment`. Prettier prints `['#', text]`. */
export function printComment(
  contents: Doc,
  comment: YamlNode,
  options: ParserOptions<YamlNode>,
): Doc {
  if (
    !options.yamlLineCommentAddSpaceOnReformat ||
    !Array.isArray(contents) ||
    contents[0] !== '#' ||
    !/^\S/u.test(comment.value ?? '') ||
    isHeader(comment, options.originalText)
  ) {
    return contents
  }

  return ['# ', ...contents.slice(1)]
}
