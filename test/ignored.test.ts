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

it('keeps ignored sequence entries separate when removing indentation', async () => {
  await check(
    'items:\n  # prettier-ignore\n  - one\n  - two\n',
    'items:\n# prettier-ignore\n- one\n- two\n',
  )
})

it('moves a single ignored mapping item without changing its spacing', async () => {
  await check(
    'items:\n  - one\n  # prettier-ignore\n  - x:   1\n    y: [a,b]\n  - [c,d]\n',
    'items:\n- one\n# prettier-ignore\n- x:   1\n  y: [a,b]\n- [ c, d ]\n',
  )
})

it('preserves blank lines and scalar content inside a nested ignored mapping', async () => {
  await check(
    'items:\n  - # prettier-ignore\n    key: |2-\n      a  \n\n      b\n    next:   true\n',
    'items:\n- # prettier-ignore\n  key: |2-\n    a  \n\n    b\n  next:   true\n',
  )
})

it('can also add indentation to an ignored sequence', async () => {
  await check(
    'items:\n# prettier-ignore\n- one\n- two\n',
    'items:\n    # prettier-ignore\n    - one\n    - two\n',
    { tabWidth: 4, yamlIndentSequenceValue: true },
  )
})

it('keeps an ignored anchor below the key and above its sequence', async () => {
  const input =
    'items:\n  # prettier-ignore\n  &list\n  - one\n  - two\ncopy: *list\n'
  await check(input, input)
})

it('keeps ignored scalar content relative to its key, not the indicator', async () => {
  await check(
    'items:\n  - key:\n      # prettier-ignore\n      |2-\n      text\n',
    'items:\n- key:\n      # prettier-ignore\n      |2-\n    text\n',
    { tabWidth: 4 },
  )
})
