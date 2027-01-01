# YAML plugin for Prettier

[![CI](https://github.com/unfunco/prettier-plugin-yaml/actions/workflows/ci.yaml/badge.svg)](https://github.com/unfunco/prettier-plugin-yaml/actions/workflows/ci.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-purple.svg)](https://opensource.org/licenses/MIT)

`@unfunco/prettier-plugin-yaml` gives you more control over how Prettier
formats YAML. You can align colons or values, keep existing line breaks,
choose how to indent sequences and adjust the spacing in comments and around
colons, braces and brackets.

With Prettier alone:

<!-- prettier-ignore -->
```yaml
#service
name: api
replicas: 3
ports: [80, 443]
```

With `yamlAlignValuesProperties` set to `on_colon` and
`yamlLineCommentAddSpaceOnReformat` enabled, the plugin produces:

<!-- prettier-ignore -->
```yaml
# service
name    : api
replicas: 3
ports   : [ 80, 443 ]
```

## Getting started

### Requirements

- [Node.js] 24+
- [Prettier] 3

### Installation and usage

```bash
npm install --save-dev prettier @unfunco/prettier-plugin-yaml
```

Add the plugin to your Prettier configuration. Set whichever options differ
from these defaults:

```json
{
  "plugins": ["@unfunco/prettier-plugin-yaml"],
  "yamlAlignValuesProperties": "do_not_align",
  "yamlBlockMappingOnNewLine": false,
  "yamlIndentSequenceValue": false,
  "yamlKeepLineBreaks": true,
  "yamlLineCommentAddSpaceOnReformat": false,
  "yamlSequenceOnNewLine": false,
  "yamlSpaceBeforeColon": false,
  "yamlSpacesWithinBraces": true,
  "yamlSpacesWithinBrackets": true
}
```

## Options

<!-- prettier-ignore-start -->

### `yamlAlignValuesProperties`

Aligns the properties of a block mapping. Defaults to `do_not_align`.

- `do_not_align` leaves properties unaligned.
- `on_colon` aligns the colons.
- `on_value` aligns the scalar values.

With `on_value`:

```yaml
name:    example
version: 1
```

### `yamlBlockMappingOnNewLine`

Starts a mapping inside a sequence on the line after the `-`. Defaults to
`false`. When `true`:

```yaml
-
  name: example
  version: 1
```

### `yamlIndentSequenceValue`

Indents a sequence under its parent key. Defaults to `false`:

```yaml
key:
- one
- two
```

When `true`:

```yaml
key:
  - one
  - two
```

### `yamlKeepLineBreaks`

Keeps an existing line break before a plain or quoted scalar value. Defaults to
`true`, so this stays on two lines. When `false`, it's joined into one:

```yaml
key:
  value
```

### `yamlLineCommentAddSpaceOnReformat`

Adds a missing space after the `#` in comments, turning `#comment` into
`# comment`. Defaults to `false`.

### `yamlSequenceOnNewLine`

Starts a sequence inside another sequence on the line after the `-`. Defaults to
`false`. When `true`:

```yaml
-
  - one
  - two
```

### `yamlSpaceBeforeColon`

Adds a space before the colon in mappings, as in `key : value`. Defaults to
`false`.

### `yamlSpacesWithinBraces`

Adds spaces inside the braces of flow mappings. Defaults to `true`, giving
`{ key: value }`. When `false`, it gives `{key: value}`. Use this instead of
Prettier's `bracketSpacing` for YAML.

### `yamlSpacesWithinBrackets`

Adds spaces inside the brackets of flow sequences. Defaults to `true`, giving
`[ one, two ]`. When `false`, it gives `[one, two]`.

<!-- prettier-ignore-end -->

## License

© 2023 [Daniel Morris]\
Made available under the terms of the [MIT License].

[daniel morris]: https://unfun.co
[mit license]: LICENSE.md
[node.js]: https://nodejs.org
[prettier]: https://prettier.io
