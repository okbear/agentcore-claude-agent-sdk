# Claude Agent SDK × AWS AgentCore 実践設計教本

**Muse型パーソナルAIエージェント**を、Anthropic の **Claude Agent SDK** と AWS の **Amazon Bedrock AgentCore**（Runtime / Memory / Gateway / Identity / Policy / Observability / Evaluations）の最新ベストプラクティスで設計・構築するための Web 教本です。

スマホや PC の空き時間（1章あたり約 6〜10 分）で快適に読めるよう、ライト／セピア（読書モード）／ダークの3テーマ切替、文字サイズ変更、読了進捗の自動保存、全文検索（`⌘K`）、カスタム SVG アーキテクチャ図、章末の理解度チェッククイズを備えています。

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fokbear%2Fagentcore-claude-agent-sdk)

## 章立て（全8章）

1. **Ch.01** Muse型アプリとは何か — 全体像と技術選定の理由
2. **Ch.02** Claude Agent SDK の核心 — エージェントループと制御メカニズム
3. **Ch.03** AgentCore Runtime — セキュアな実行基盤とセッション設計
4. **Ch.04** AgentCore Memory — 短期記憶と長期記憶で「自分専用」を育てる
5. **Ch.05** AgentCore Gateway & Identity — 外部アプリ連携と認証の統一設計
6. **Ch.06** 安全性・ガバナンス・可観測性 — 本番運用のための防御線
7. **Ch.07** 実践設計パターン集 — Muse型アプリのための5大アーキテクチャパターン
8. **Ch.08** 実装ロードマップとリファレンス構成 — 明日から作り始めるために
9. **Ch.09（発展編）** Generative UI 発展編 — AG-UI / A2UI と Claude Agent SDK の統合
10. **Appendix（付録）** 認証・認可の実践ガイド — OAuth 2.0 / OIDC / SAML / SigV4 とトークン管理

## Vercel へのデプロイ手順

1. [Vercel Dashboard](https://vercel.com/new) を開き、`okbear/agentcore-claude-agent-sdk` リポジトリをインポートします（または上の **Deploy with Vercel** ボタンをクリック）。
2. Framework Preset は自動で **Vite** が検出されます（Build Command: `npm run build` / Output Directory: `dist`）。
3. **Deploy** を押すと、`vercel.json` の SPA リライト設定込みで即座に公開されます。以降は `main` への push ごとに自動デプロイされます。

## ローカル開発

```bash
npm install
npm run dev
```

ビルド確認:

```bash
npm run build
npm run preview
```
