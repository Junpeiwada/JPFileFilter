# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

VS Code 拡張「JP File Filter」。エクスプローラーのタイトルバーに漏斗ボタンを追加し、押すと標準のツリー内 Find（`⌥⌘F`）を開いてファイル名で絞り込めるようにする。独自のフィルタ UI は持たず、VS Code 標準機能を呼び出すだけの薄い拡張。

## コマンド

```bash
npm install
npm run compile         # tsc で src/ → out/ にコンパイル
npm run watch           # 監視コンパイル
npm run package         # vsce で VSIX 生成
npm run try             # 開発中の版を、普段と別の VS Code で開く（-- <フォルダ> で開く場所を指定）
npm run install-store   # 普段の VS Code をストア版に入れ直す（その後 Reload Window が必要）
npm run publish:patch   # patch を上げて Marketplace に公開（要 PAT。docs/publish.md 参照）
```

テスト・lint は無い。動作確認は `npm run try` か、VS Code で F5（拡張機能開発ホスト）。

普段の VS Code に手元の VSIX や、版を指定した導入（`@1.2.3` など）は使わない。その版に固定され、ストアからの自動更新が止まる。ストア版を上書きしても直らないので、`npm run install-store` で入れ直す。

## 構成

- 実装は [src/extension.ts](src/extension.ts) のみ。コマンド `jpfilefilter.open` が `workbench.files.action.focusFilesExplorer` → `list.find` を順に実行する。`list.find` はフォーカス中のツリーに効くため、この順序が重要。
- ボタン配置は [package.json](package.json) の `contributes.menus["view/title"]`（`view == workbench.explorer.fileView`, `group: navigation@0`）で定義。
- `activationEvents` は意図的に空（コマンド実行時に起動し、VS Code 起動を遅らせない）。
- `@types/vscode` は `1.85.0` に固定し、`engines.vscode` (`^1.85.0`) と揃えている。上げる場合は両方を合わせる。
- `.vscodeignore` で `src/`・`docs/` などを VSIX から除外している。

## 公開

Marketplace への公開・PAT 更新手順は [docs/publish.md](docs/publish.md)。同じバージョンでの再公開は拒否されるため、必ずバージョンを上げる。

## 関連

- 姉妹拡張 [../JPStartupPage](../JPStartupPage)（同じ作者の VS Code 拡張。公開手順・スクリプト構成の参照元）

@MEMORY.md
