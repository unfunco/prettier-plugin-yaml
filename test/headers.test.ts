// SPDX-FileCopyrightText: 2027 Daniel Morris <daniel@honestempire.com>
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import { it } from 'node:test'

import prettier from 'prettier'

import plugin from '../src/index.ts'

function format(text: string) {
  return prettier.format(text, {
    parser: 'yaml',
    plugins: [plugin],
    yamlLineCommentAddSpaceOnReformat: true,
  })
}

for (const header of [
  '#!/usr/bin/env ansible-playbook',
  '#cloud-config',
  '#cloud-config-archive',
  '## template: jinja\n#cloud-config',
  '#%RAML 1.0',
]) {
  it(`preserves ${JSON.stringify(header)} while spacing ordinary comments`, async () => {
    const input = `${header}\n#note\nkey: value #inline\n`
    assert.equal(
      await format(input),
      `${header}\n# note\nkey: value # inline\n`,
    )
  })
}

it('only treats recognised markers in header positions as directives', async () => {
  assert.equal(
    await format(
      '#cloud-configuration\n#cloud-config\nkey: value #!important\n',
    ),
    '# cloud-configuration\n# cloud-config\nkey: value # !important\n',
  )
})
