import type { Chapter } from '../../types/book';

export const ch08RoadmapReference: Chapter = {
  id: '08-roadmap-reference',
  number: '08',
  part: 'Part 3 · 実践設計パターン',
  title: '実装ロードマップとリファレンス構成 — 明日から作り始めるために',
  subtitle:
    '最初から全機能を盛り込む必要はありません。小さく始めて確実に本番クオリティへ育てる4段階ロードマップ、推奨モノレポ構成、そして本番前チェックリストをまとめました。',
  readingMinutes: 7,
  tags: ['ロードマップ', 'ディレクトリ構成', 'チェックリスト', 'リファレンス'],
  keyTakeaways: [
    'Phase 1（ローカルMVP）から Phase 4（本番運用・評価自動化）までの現実的な開発ステップを描く',
    'フロントエンド・AgentCore Runtime・AWS CDK をすべて TypeScript で統一する推奨モノレポ構成を把握する',
    'リリース前に確認すべきセキュリティ・コスト・運用の落とし穴チェックリストを手元に残す',
  ],
  sections: [
    {
      id: 'phased-roadmap',
      title: '8.1 4段階の段階的開発ロードマップ',
      blocks: [
        {
          type: 'paragraph',
          text: 'Muse型アプリは構成要素が多いため、最初から Gateway・Identity・Policy・Memory・Evaluations をすべて同時に構築しようとすると手が止まります。まずは手元の PC で「動くエージェントの体験」を作り、1フェーズずつ AgentCore のマネージドサービスへ置き換えていくのが最も確実です。',
        },
        {
          type: 'diagram',
          diagramId: 'roadmap-phases',
          title: '図 8-1: ローカル MVP から本番運用までの4段階ロードマップ',
          caption:
            '各フェーズで検証すべきゴールを明確に区切ることで、迷わずプロダクション品質へ到達できます。',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              lead: 'Phase 1（Week 1–2）: ローカル MVP で思考ループを磨く',
              text: '手元で `@anthropic-ai/claude-agent-sdk` + `CLAUDE_CODE_USE_BEDROCK=1` を動かし、システムプロンプト・Built-in Tools・Skills（`.claude/skills/`）・Subagents・`PreToolUse` Hook の感触を掴む。',
            },
            {
              lead: 'Phase 2（Week 3–4）: AgentCore Runtime & Memory へ載せる',
              text: '`bedrock-agentcore`（TypeScript SDK）の `BedrockAgentCoreApp` でラップして AgentCore Runtime へデプロイ。さらに AgentCore Memory（STM + User Preference / Semantic LTM）を接続し、「昨日の会話を覚えている」体験を実現する。',
            },
            {
              lead: 'Phase 3（Week 5–6）: Gateway・Identity・Policy で外部連携と安全境界を固める',
              text: 'Google カレンダー / Gmail / Slack などの MCP ターゲットを AgentCore Gateway に登録し、AgentCore Identity の OAuth 3LO と Dogwood/Cedar Policy（まず `LOG_ONLY` → `ENFORCE`）および承認 UI を統合する。',
            },
            {
              lead: 'Phase 4（Week 7+）: Observability・Evaluations・先回り提案で進化させる',
              text: 'CloudWatch Observability でトレースとユーザー別コストを監視し、AgentCore Evaluations で自動回帰テストを回す。EventBridge による毎朝ブリーフィングや AgentCore Browser 連携を追加する。',
            },
          ],
        },
      ],
    },
    {
      id: 'recommended-structure',
      title: '8.2 推奨リポジトリ構成（フルスタック TypeScript モノレポ）',
      blocks: [
        {
          type: 'paragraph',
          text: 'エージェント本体（TypeScript / AgentCore Runtime）、ユーザー向け UI（Next.js / Expo）、共通型パッケージ（Zod スキーマ）、およびインフラ定義（AWS CDK）を **すべて TypeScript のモノレポ** で統一すると、リクエスト型や承認プロトコルをエンドツーエンドで型安全に共有できます。',
        },
        {
          type: 'code',
          language: 'text',
          filename: 'repository-layout',
          caption: 'Muse型パーソナルAIエージェントのフルスタック TypeScript モノレポ構成',
          code: `muse-personal-agent/
├── apps/
│   ├── web/                       # Next.js / Vercel (チャットUI・承認カード・同意フロー)
│   └── mobile/                    # React Native / Expo (Push通知・音声入力)
├── packages/
│   └── shared-schema/             # 共通の Zod スキーマ（承認イベント・ストリーミング型）
├── services/
│   └── agent-runtime/             # Node.js 22+ / TypeScript + AgentCore Runtime
│       ├── src/
│       │   ├── index.ts           # BedrockAgentCoreApp エントリポイント
│       │   ├── memoryBridge.ts    # AgentCore Memory (STM/LTM) 連携
│       │   ├── hooks.ts           # PreToolUse / PostToolUse / HITL 制御
│       │   └── subagents.ts       # 調査・予定確認・起案サブエージェント定義
│       ├── .claude/
│       │   └── skills/            # ドメイン別 SKILL.md（旅行計画、議事録整理等）
│       ├── agentcore.json         # Runtime 設定（header allowlist / Memory ID 等）
│       └── package.json           # @anthropic-ai/claude-agent-sdk, bedrock-agentcore, zod
├── gateway/
│   ├── openapi/                   # 外部API / 自社API の OpenAPI スキーマ
│   └── policies/                  # AgentCore Policy (Dogwood / Cedar ルール)
│       └── muse_safety.cedar
├── infra/                         # AWS CDK (TypeScript)
│   ├── runtime-stack.ts           # AgentCore Runtime (V2) + IAM + VPC
│   ├── memory-stack.ts            # AgentCore Memory + KMS CMK + Strategies
│   ├── gateway-stack.ts           # AgentCore Gateway + Identity + Policy Engine
│   └── scheduler-stack.ts         # EventBridge Scheduler (先回り提案用)
└── evals/                         # AgentCore Evaluations 用データセット & 評価スクリプト`,
        },
      ],
    },
    {
      id: 'production-checklist',
      title: '8.3 本番リリース前チェックリスト',
      blocks: [
        {
          type: 'checklist',
          title: 'セキュリティ・コスト・運用の最終確認（8項目）',
          items: [
            {
              label: 'Bedrock IAM 認証と最小権限',
              detail: 'API キーをハードコードせず、`CLAUDE_CODE_USE_BEDROCK=1` と Runtime 実行ロールの最小権限 IAM で動かしているか。',
            },
            {
              label: 'セッション隔離と名前空間分離',
              detail: 'Runtime の `runtimeSessionId` と Memory の `actor_id` / Namespace がユーザー単位で厳密に分離されているか。',
            },
            {
              label: '二重の破壊的操作ガード',
              detail: '送信・予約・削除・決済系ツールが Claude SDK の Hooks と AgentCore Policy の両方で保護されているか。',
            },
            {
              label: 'アイドルメモリ課金の制御',
              detail: '非同期タスク完了時・承認待ち移行時に `StopRuntimeSession` を呼び、アイドルタイムアウトも適切に短縮しているか。',
            },
            {
              label: 'Memory Poisoning 対策と TTL',
              detail: '未検証の外部テキストを直接 LTM 抽出に流さず、ユーザーからの記憶削除要求と TTL 設定に対応しているか。',
            },
            {
              label: 'OAuth 同意エラー時の UX',
              detail: 'Token Vault にトークンがない・失効した際に、Consent Portal の再認可導線を分かりやすく提示できるか。',
            },
            {
              label: 'OpenInference トレースの有効化',
              detail: 'CloudWatch Observability でユーザー別・モデル別のトークン消費と失敗スパンを追跡できているか。',
            },
            {
              label: '評価データセットの整備',
              detail: '代表的な 20〜50 件のユーザーシナリオを AgentCore Evaluations に登録し、プロンプト変更時の品質劣化を検知できるか。',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '最初の一歩：まずは 1 つの「毎日使いたいワークフロー」から',
          body: 'Muse型アプリは夢が広がるぶん、最初から全部入りを目指すと遠回りになります。「毎朝7時にカレンダーと重要メールを読んで、今日の優先3タスクと空き時間ブロック案を届けてくれる」という1つの体験を Phase 1〜3 で作り切れば、同じ土台の上にあらゆるパーソナル機能を横展開できます。',
        },
      ],
    },
  ],
  quiz: [
    {
      question:
        'Muse型アプリをゼロから立ち上げる際の最も現実的で失敗しにくい進め方はどれですか？',
      options: [
        '最初から全外部アプリ連携・A/Bテスト・マルチリージョン構成を完璧に作って 6 ヶ月後に初めて動かす',
        'Phase 1 でローカルの Claude Agent SDK + Bedrock で1つのコア体験を磨き、Phase 2 で Runtime/Memory、Phase 3 で Gateway/Identity/Policy、Phase 4 で Observability/Evaluations へと段階的に移行する',
        'セキュリティや Policy は本番公開して事故が起きてから考える',
      ],
      correctIndex: 1,
      explanation:
        '段階的に AgentCore のマネージド機能を取り入れることで、エージェントの体験品質を確かめながら、確実に本番レベルの安全性と拡張性を備えた構成へ育てられます。',
    },
  ],
};
