# G.trans Universe (`g-trans-7`)

ダーク宇宙テーマの **Three.js WebGL** シネマティック体験。7シーンのオートパイロット巡航と手動ホイール操作。

## 技術スタック

- React 19 + Vite 6 + Tailwind CSS v4
- Three.js `ThreeCanvas`（カスタム WebGL エンジン）
- Web Audio API（`utils/audio.ts`）
- Motion + Lucide（HUD / イントロ）

## ローカル開発

```bash
npm install
npm run dev
```

→ http://localhost:3020

## 操作

| 操作 | 動作 |
|------|------|
| ENTER ボタン | イントロ解除 + オーディオ開始 |
| オートパイロット | 7シーンを自動巡航（ループ） |
| ホイール / スワイプ / 矢印キー | 手動進行（オートパイロット解除） |
| 3D ノードクリック | 都市アラート表示 |
| HUD ナビ | シーン直接ジャンプ |

## デプロイ

GitHub Pages: `.github/workflows/pages.yml`（`gh-pages` ブランチ方式）

```bash
git init
git add .
git commit -m "Initial g-trans-7 setup"
git remote add origin https://github.com/Tatsumaru2016/g-trans-7.git
git branch -M main
git push -u origin main
```

Settings → Pages → **Deploy from branch** → `gh-pages` / root

公開 URL: https://tatsumaru2016.github.io/g-trans-7/
