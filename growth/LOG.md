# BENCHCORE 成長ログ

施策ごとに「日付／数字／施策／予想／判定」を追記していく。新しいものを上に。

## 2026-11-30 パーツ別ページの自動生成（PR: growth/20261130-part-pages、#1 の後にマージ）
- 数字: 取れなかった。Search Console・Vercelともにコネクタ未接続（Windsor.ai / Vercel コネクタ未導入）。本番URLも未確定（GitHubのホームページ欄は `benchcore.vercel.app`、Vercelのデプロイは `benchcore-i99q` プロジェクト。この環境からはどちらも開けず確認できなかった）
- 判定: 2026-11-27 土台づくり → 判定不能（まだ未マージ・3日しかたっていない。12/11以降に再判定）
- 発見: mainの `index.html` は初期化時に `updateCompare()` がエラーになり、スプレッドシートを一度も読みにいかない（Playwrightで確認。シートへのリクエスト0件、ランキング表0行）。CLAUDE.mdのロードマップ先頭に追加
- 施策: ビルド時にスプレッドシートCSVから `/cpu/<slug>/` `/gpu/<slug>/` と一覧 `/cpu/` `/gpu/` を生成。各ページに製品名入りのtitle・description・スペック表・順位・Product構造化データ。トップのフッターから一覧へリンク
- 予想: 「〇〇 性能」「〇〇 ベンチマーク」「〇〇 スコア」などの製品名クエリでの表示回数が出始める。Search Consoleのページ別で `/cpu/` `/gpu/` 配下に表示が付く。インデックスされるまで1〜3週間
- 判定予定日: マージから3週間後（マージが今週なら 2026-12-21 ごろ）

## 2026-11-27 土台づくり（PR: growth/foundation）
- 数字: 計測なし（アナリティクス未導入、Search Consoleのみ）。この週を基準値にする
- 施策: `index.html.html` → `index.html` にリネーム（旧URLは `/` へ301）、meta description・OGP追加、robots.txt追加、Vercel Web Analytics導入
- 予想: トップページが正しくインデックスされ、Search Consoleの表示回数が出始める
- 判定: 未（2026-12-11以降に判定）
