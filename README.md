# JP File Filter

VS Code のエクスプローラー上部に**絞り込みボタン（漏斗アイコン）**を追加する拡張。押すとエクスプローラーのファイル名フィルタ（標準の Find、`⌥⌘F` / `Ctrl+Alt+F`）が開き、**ツリー表示のまま**ファイル名で絞り込める。ショートカットを覚えなくてよい。

## 使い方

1. エクスプローラー上部の「新しいファイル」「折りたたむ」などが並ぶ所にある**漏斗アイコン**を押す
   （アイコンはエクスプローラーにマウスを乗せると表示される）
2. 出てきた入力枠にファイル名の一部を打つ
3. 入力枠の右側の**漏斗アイコン（フィルタモード）を ON** にしておくと、一致したファイルとその親フォルダだけがツリーに残る（OFF だとハイライトのみ。ON/OFF は VS Code が記憶する）
4. `Esc` で元のツリーに戻る

コマンドパレットからは `JP File Filter: ファイル名で絞り込み` でも開ける。

## 仕組み

標準コマンドを 2 つ順に呼ぶだけ（[src/extension.ts](src/extension.ts)）。

1. `workbench.files.action.focusFilesExplorer` … エクスプローラーのツリーにフォーカスを移す
2. `list.find` … フォーカス中のツリーで Find（`⌥⌘F` 相当）を開く

ボタンは `contributes.menus["view/title"]` で `view == workbench.explorer.fileView` に追加している。`activationEvents` は空（コマンド実行時に自動で起動する）ので、VS Code の起動を遅らせない。

## 開発

```bash
npm install
npm run compile     # TypeScript コンパイル
npm run watch       # 監視コンパイル
```

VS Code でこのフォルダを開いて F5（拡張機能開発ホスト）で動作確認。

## インストール

Marketplace から「JP File Filter」で検索してインストールする（Settings Sync の拡張同期で他のマシンにも入る）。

手元のソースを試す場合:

```bash
npm run try   # 普段と別の VS Code で開く。普段の VS Code には入らない
```

普段の VS Code をストア版に入れ直すときは `npm run install-store` を実行し、ウィンドウをリロード（⌘⇧P →「Developer: Reload Window」）する。

## 公開

[docs/publish.md](docs/publish.md) を参照（`npm run publish:patch` で patch を上げて公開）。

## ライセンス

[MIT License](LICENSE) — Copyright (c) 2026 Junpei Wada
