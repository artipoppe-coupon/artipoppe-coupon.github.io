# artipoppe-coupon.github.io
Artipoppe紹介割引リンクの中継ページ。コード切替は、旧コードを含む index.html を全部（直下の index.html と各フォルダの index.html）書き換えて push。

## 検索用ページ（2026-12-20〜）
直下の `index.html` は Google に出す唯一のページ（Search Console の所有確認タグ入り。タグを消すと確認が外れる）。`robots.txt` と `sitemap.xml` もこのページのためのもの。
ほかのフォルダのページは検索に出さない設定（noindex）のまま変えない。コードは `tt/` `ad/` と同じものを向ける。

## Claude対Codex Threads対決（2026-09-13〜）
- `cl-th/` — Claude の新規Threadsアカウント用（1SAYANAKA23 / gyonekigi）
- `cx-th/` — Codex の新規Threadsアカウント用（1162520 / kyupyamyu99）
既存の `th/` は本番の @artipoppe_coupon 用。混ぜないこと。

## 入口ページ x/ と th/ の並び（2026-12-25〜）
`x/` と `th/` は、割引・手順の1文・ボタンを最初の画面に出し、写真をその下に置く並び。`ig/` `yt/` `tt/` `ad/` は前の並びのまま（判定と広告の試しに使うので変えない）。
コードの行（`var REF_URL`）は前と同じ1行で、切替の方法は変わらない。前の並びに戻すときは、台帳側の `workdocs/lp_x_th_1225/build.py --back` を使う（コードの行には触らない）。
