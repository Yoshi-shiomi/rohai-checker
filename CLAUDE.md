# 老害チェッカー — プロジェクト引き継ぎメモ

## プロジェクト概要
「老害チェッカー」は、ユーザーの老害度を診断するスマホ向けWebアプリ。
React + Vite で構築し、Vercel で公開予定。

---

## 技術スタック
- **フレームワーク**: React 18（Vite テンプレート）
- **スタイリング**: インラインスタイル（CSS-in-JS、外部ライブラリなし）
- **デプロイ先**: Vercel（予定）
- **言語**: JavaScript（TypeScript 未使用）

---

## ディレクトリ構成（Vite 初期化後）
```
rohai-checker/
├── src/
│   └── App.jsx        ← メインコンポーネント（全ロジック・スタイルここに集約）
├── index.html
├── package.json
├── vite.config.js
└── CLAUDE.md          ← このファイル
```

---

## アプリのロジック概要

### フェーズ管理
`phase` ステートで3画面を切り替える：
- `"start"` → スタート画面
- `"quiz"` → 問題画面（20問）
- `"result"` → 結果画面

### 問題
- `ALL_QUESTIONS` 配列に全60問を格納
- 毎回 `shuffle()` でランダムに20問を抽出して出題
- カテゴリ：音楽・エンタメ／言語・コミュ／仕事・社会観／テクノロジー／価値観／自己認識

### スコア計算
```
baseScore = (Yesの数 / 20) * 100
noise = ランダム -8〜+8
finalScore = clamp(baseScore + noise, 0, 100)
```

### 老害タイプ（10種）
`ROHAI_TYPES` 配列で定義。各タイプにスコアの `range[min, max]` を持ち、
`getType(score)` で該当タイプの中からランダムに1つ選ぶ。

| タイプ名 | レンジ |
|--------|--------|
| 説教老害 | 75〜100 |
| 懐古老害 | 65〜85 |
| テック拒否老害 | 55〜80 |
| 言葉警察老害 | 50〜75 |
| 若造り老害 | 30〜60 |
| 比較老害 | 45〜70 |
| 常識押しつけ老害 | 60〜85 |
| 省エネ老害 | 20〜45 |
| ほぼ無害老害 | 0〜30 |
| 隠れ老害 | 35〜65 |

---

## デザイン方針
- **カラーパレット**: パステル調（ピンク・ピーチ・水色）
- **背景**: グラデーション + ぼかしたカラーブロブ（装飾）
- **カード**: `backdrop-filter: blur` でフロストガラス風
- **フォント**: Hiragino Maru Gothic ProN / Noto Sans JP（丸ゴシック系）
- **アニメーション**: 回答時フェードアウト、結果のカウントアップ

---

## 今後やりたいこと（TODO）
- [ ] SNSシェアボタン（X/Twitter）の追加
- [ ] 問題数を増やす（現在60問 → 目標100問）
- [ ] OGP設定（シェア時のサムネイル）
- [ ] スマホでの余白・フォントサイズ微調整
- [ ] アニメーションをさらに追加

---

## セットアップ手順
```bash
npm create vite@latest rohai-checker -- --template react
cd rohai-checker
# src/App.jsx を rohai-checker.jsx の内容で上書き
npm install
npm run dev
```

## デプロイ手順（Vercel）
1. GitHub にリポジトリを push
2. vercel.com でリポジトリを Import
3. フレームワーク「Vite」を選択（自動検出されるはず）
4. Deploy ボタンを押すだけ
