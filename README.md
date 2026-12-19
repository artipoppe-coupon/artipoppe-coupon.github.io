# artipoppe-coupon.github.io
Artipoppe紹介割引リンクの中継ページ。コード切替は、旧コードを含む index.html を全部（直下の index.html と各フォルダの index.html）書き換えて push。

## 検索用ページ（2026-12-20〜）
直下の `index.html` は Google に出す唯一のページ（Search Console の所有確認タグ入り。タグを消すと確認が外れる）。`robots.txt` と `sitemap.xml` もこのページのためのもの。
ほかのフォルダのページは検索に出さない設定（noindex）のまま変えない。コードは `tt/` `ad/` と同じものを向ける。

## Claude対Codex Threads対決（2026-09-13〜）
- `cl-th/` — Claude の新規Threadsアカウント用（1SAYANAKA23 / gyonekigi）
- `cx-th/` — Codex の新規Threadsアカウント用（1162520 / kyupyamyu99）
既存の `th/` は本番の @artipoppe_coupon 用。混ぜないこと。
