# MEMORY.md

## ユーザー

## プロジェクト

### Marketplace に 0.1.0 を公開済み
2026-10-01 に `npm run publish` で `junpeiwada.jpfilefilter` v0.1.0 を初回公開した。以後の公開はバージョンを上げる必要がある（`npm run publish:patch` など）。手順・履歴は [docs/publish.md](docs/publish.md)。
記録日: 2026-10-01

### PAT を 2026-10-01 に作り直した
公開前に Azure DevOps で PAT を新規作成し `vsce login junpeiwada` で保存した。期限が切れたら docs/publish.md の「トークンが切れたとき」の手順で Regenerate する。
記録日: 2026-10-01

## 参照

- 公開ページ: https://marketplace.visualstudio.com/items?itemName=junpeiwada.jpfilefilter
- 管理画面: https://marketplace.visualstudio.com/manage/publishers/junpeiwada/extensions/jpfilefilter/hub
