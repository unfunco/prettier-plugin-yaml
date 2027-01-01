// SPDX-FileCopyrightText: 2027 Daniel Morris <daniel@honestempire.com>
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import { it } from 'node:test'

import prettier, { type Options } from 'prettier'

import plugin from '../src/index.ts'

async function check(input: string, expected: string, options: Options = {}) {
  const config = { parser: 'yaml', plugins: [plugin], ...options }
  assert.equal(await prettier.format(input, config), expected)
  assert.equal(await prettier.format(expected, config), expected)
}

it('keeps explicit scalar indentation relative to an unindented sequence', async () => {
  await check(
    'items:\n  - |2-\n    hello\n  - >1\n   one\n   two\n',
    'items:\n- |2-\n  hello\n- >1\n one\n two\n',
  )
})

it('preserves extra spaces, blank lines, comments and keep chomping', async () => {
  await check(
    'items:\n  - text: |2+ # note\n        one  \n\n      two\n\n',
    'items:\n- text: |2+ # note\n      one  \n\n    two\n\n',
  )
})

it('moves the scalar with a mapping placed below its sequence marker', async () => {
  await check('- key: |2-\n    hello\n', '-\n    key: |2-\n      hello\n', {
    tabWidth: 4,
    yamlBlockMappingOnNewLine: true,
  })
})

it('retains the indicator when reindenting a sequence', async () => {
  await check('items:\n- |2-\n  hello\n', 'items:\n    - |2-\n      hello\n', {
    tabWidth: 4,
    yamlIndentSequenceValue: true,
  })
})
