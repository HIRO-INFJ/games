# Hiroのゲーム

ブラウザで遊べる自作ゲームの専用サイト。公開先: https://hirogames.vercel.app/

- 入り口は `index.html`、各ゲームは `<フォルダ名>/index.html`、入り口の絵は `shots/`
- 公開はこのフォルダで `npx vercel@latest deploy --prod`（push しただけでは公開されない）
- サイトのファイルには、作者のほかのサイトへのリンクや、名前の入ったアクセス計測を入れない
- アクセス数は Vercel の hirogames の Analytics で見る。各ページの `<title>` の次に `<script defer src="../stats.js"></script>` を入れる（ゲームを上書きしたら入れ直す。`move/` には入れない）
- セーブはブラウザの localStorage に入る。保存のキー名を変えると、遊んでいる人のデータが消える
- `move/` は、前の置き場所から移ってきた人の記録を受け取るページ。消さない
- `gh-pages` ブランチは、前の置き場所から新しい公開先へ送るページ
