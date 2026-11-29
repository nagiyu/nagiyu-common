#!/usr/bin/env bash
# pack した tarball を別のディレクトリに入れ、使う側と同じ形で読めるかを確かめる。
# files や exports、ビルドの書き損じは、リポジトリの中のファイルを直接見ても気づけず、publish してから表に出るため、tarball で見る
set -euo pipefail

repo_dir=$(cd "$(dirname "$0")/.." && pwd)
work_dir=$(mktemp -d)
trap 'rm -rf "$work_dir"' EXIT

# npm pack は prepack でビルドするので、publish と同じ中身になる
tarball=$(cd "$repo_dir" && npm pack --silent --pack-destination "$work_dir" | tail -n 1)

consumer="$work_dir/consumer"
mkdir -p "$consumer"
cd "$consumer"
# package.json に type を書かず、既定の CommonJS の使う側にする。ESM の確認は .mjs で行う
npm init -y >/dev/null
npm install --silent --no-save --no-package-lock "$work_dir/$tarball" typescript@6 @types/node@26

# exports の両方の入口を、require と import の両方で読む。
# CJS 版は dist/cjs の {"type": "commonjs"} が無いと ESM として読まれて壊れるので、require で見る
cat > check.cjs <<'CJS'
const common = require('@nagiyu/common');
const push = require('@nagiyu/common/push');
if (typeof common.formatFileSize !== 'function') throw new Error('require: @nagiyu/common が読めない');
if (typeof push.sendWebPushNotification !== 'function') throw new Error('require: @nagiyu/common/push が読めない');
CJS
cat > check.mjs <<'MJS'
import * as common from '@nagiyu/common';
import * as push from '@nagiyu/common/push';
if (typeof common.formatFileSize !== 'function') throw new Error('import: @nagiyu/common が読めない');
if (typeof push.sendWebPushNotification !== 'function') throw new Error('import: @nagiyu/common/push が読めない');
MJS
node check.cjs
node check.mjs

# 配った型で検査されていることを、間違った型の引数が型エラーになることで見る。型が any に落ちると、ここで気づける
cat > types-check.ts <<'TYPES'
import { formatFileSize } from '@nagiyu/common';
import { sendWebPushNotification } from '@nagiyu/common/push';

formatFileSize(1024);
// @ts-expect-error 数値でない引数は型エラーになる
formatFileSize('1024');
void sendWebPushNotification;
TYPES
npx --no-install tsc --noEmit --strict --module nodenext --moduleResolution nodenext --types node types-check.ts

echo "ok: @nagiyu/common"
