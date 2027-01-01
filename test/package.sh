#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2027 Daniel Morris <daniel@honestempire.com>
# SPDX-License-Identifier: MIT

set -euo pipefail

prettier_version=$(node -p "require('./package.json').devDependencies.prettier")
mv "$(npm pack --silent --ignore-scripts)" "$RUNNER_TEMP/package.tgz"

# Resolve the plugin as a consumer would, outside the source checkout.
cd "$(mktemp -d "$RUNNER_TEMP/consumer.XXXXXX")"
npm install --ignore-scripts --no-audit --no-fund \
  "$RUNNER_TEMP/package.tgz" "prettier@$prettier_version"

printf 'items:\n  - one\n  - two\n' |
  ./node_modules/.bin/prettier --plugin @unfunco/prettier-plugin-yaml --stdin-filepath example.yaml |
  diff -u <(printf 'items:\n- one\n- two\n') -
