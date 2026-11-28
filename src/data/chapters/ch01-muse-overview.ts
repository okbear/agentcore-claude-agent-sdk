import type { Chapter } from '../../types/book';

export const ch01MuseOverview: Chapter = {
  id: '01-muse-overview',
  number: '01',
  part: 'Part 1 · 基礎と全体像',
  title: 'Muse型アプリとは何か — 全体像と技術選定の理由',
  subtitle:
    '「質問に答えるチャットボット」から「アプリを閉じても自律的に働く自分専用の秘書」へ。Muse型パーソナルAIエージェントの要件を分解し、Claude Agent SDK × AWS Bedrock AgentCore が最適解である理由を整理します。',
  readingMinutes: 6,
  tags: ['Muse型エージェント', 'アーキテクチャ全体像', '技術選定'],
  keyTakeaways: [
    'Muse型パーソナルAIエージェントが満たすべき5つの本質的要件を理解する',
    'Claude Agent SDK（思考とハーネス）と Amazon Bedrock AgentCore（実行・記憶・統合・防御基盤）の役割分担を把握する',
    '本番運用を見据えた全体アーキテクチャの鳥瞰図を頭に入れる',
  ],
  sections: [
    {
      id: 'shift-to-muse',
      title: '1.1 チャットボットから「常駐パーソナルAIエージェント」へ',
      blocks: [
        {
          type: 'paragraph',
          text: '従来の生成AIアプリは、ユーザーが画面を開いてプロンプトを送り、数秒後にテキストを受け取る「同期・単発のチャットボット」でした。これに対し、2026年に大きな注目を集めている **Muse** のようなパーソナルAIエージェントは、ユーザー体験の前提そのものを変えています。',
        },
        {
          type: 'paragraph',
          text: 'Muse型アプリでは、ユーザーが「来週の出張に合わせてフライト候補を調べて、関係者に日程調整メールの下書きを作り、カレンダーに仮押さえしておいて」と頼んだら、**スマホのアプリを閉じても裏側で作業が継続**します。さらに、日々のやり取りからユーザーの好み・仕事のリズム・人間関係を学習し、指示される前から先回りして提案してくれる「自分専用の常駐秘書」へと育っていきます。',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'なぜ自作が難しいのか？',
          body: 'プロンプトと単純なAPI呼び出しだけでは「長時間実行」「ユーザーごとの安全な隔離」「複数外部アプリのOAuth認証」「長期記憶の自動抽出」「誤送信・誤決済の決定的ブロック」のすべてを自前構築する羽目になり、本来のエージェント体験の開発に辿り着けません。',
        },
      ],
    },
    {
      id: 'five-requirements',
      title: '1.2 Muse型アプリが満たすべき5つの本質的要件',
      blocks: [
        {
          type: 'paragraph',
          text: 'Museのようなアプリケーションを設計する際は、まず以下の5つの要件を明確に切り分けることが重要です。この5つが、そのまま本教本の各章のテーマに対応しています。',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              lead: '自律的なツール実行とバックグラウンド継続',
              text: 'ファイル操作・Web検索・複数ステップの計画と再試行を自律的に回し、ユーザーがアプリを閉じても数分〜数時間かけてタスクを完遂できること。',
            },
            {
              lead: '短期・長期のパーソナル記憶',
              text: '会話の文脈（短期記憶）だけでなく、「朝9時前は会議を入れない」「簡潔な箇条書きを好む」といった嗜好や過去の経験（長期記憶）をセッションを跨いで保持・活用できること。',
            },
            {
              lead: '外部アプリ横断連携と安全な代理認証',
              text: 'Gmail、Googleカレンダー、Slack、Notion、社内APIなどを統一インターフェースで扱い、ユーザー本人の権限（OAuth 2.0）で安全に代理操作できること。',
            },
            {
              lead: '誤操作を防ぐ決定的なガードレールと人間承認（HITL）',
              text: '「勝手にメールを送信した」「意図しない予約を確定した」といった事故を防ぐため、プロンプト任せではなくコードとポリシーで破壊的操作を確実に止め、承認を得られること。',
            },
            {
              lead: '可観測性（Observability）と継続的な品質評価',
              text: 'エージェントがどのツールを何回呼び、どこで失敗・遅延したかをトレースでき、本番データから品質を定量評価・改善できること。',
            },
          ],
        },
      ],
    },
    {
      id: 'why-sdk-and-agentcore',
      title: '1.3 なぜ Claude Agent SDK × AWS AgentCore なのか',
      blocks: [
        {
          type: 'paragraph',
          text: 'この5要件を最も少ないボイラープレートで、かつエンタープライズ品質で満たせるのが **Claude Agent SDK** と **Amazon Bedrock AgentCore** の組み合わせです。両者は競合するものではなく、**「頭脳と手足のハーネス」と「クラウド実行・記憶・統合・統制インフラ」**という綺麗な補完関係にあります。',
        },
        {
          type: 'table',
          caption: 'Muse型要件に対する Claude Agent SDK と AgentCore の役割分担',
          headers: ['Muse型の要件', 'Claude Agent SDK の役割', 'AWS Bedrock AgentCore の役割'],
          rows: [
            [
              '自律実行・長時間タスク',
              '計画・ツール実行・観察を回す Agent Loop、Built-in Tools、Subagents、Skills',
              '**Runtime**: Firecracker microVM によるユーザー単位の完全隔離と最大8時間の非同期実行',
            ],
            [
              '短期・長期パーソナル記憶',
              'セッション状態の管理（`resume` / `fork`）とコンテキスト圧縮',
              '**Memory**: 短期記憶（STM）と4戦略の長期記憶（LTM）の自動抽出・KMS暗号化',
            ],
            [
              '外部アプリ横断連携',
              'MCP クライアント機能とツール選択・呼び出しの最適化',
              '**Gateway & Identity**: OpenAPI/Lambda/MCP の統一エンドポイント化と OAuth 3LO Token Vault',
            ],
            [
              '安全性・承認ガードレール',
              '**Hooks**（`PreToolUse`等）と **`canUseTool`** によるアプリ層の HITL 承認',
              '**Policy**: Dogwood（Cedar互換）によるツール境界での決定的ブロック + Bedrock Guardrails',
            ],
            [
              '運用・品質改善',
              'OpenInference 規約に沿った構造化トレース出力',
              '**Observability & Evaluations**: CloudWatch 可視化、オンライン評価、A/B 最適化',
            ],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'muse-architecture',
          title: '図 1-1: Claude Agent SDK × AWS AgentCore による Muse型全体アーキテクチャ',
          caption:
            'クライアントは AgentCore Runtime 上の隔離された microVM と通信し、内部で動く Claude Agent SDK が Memory・Gateway・Built-in Sandbox を統率します。',
        },
        {
          type: 'callout',
          variant: 'best-practice',
          title: '設計の基本原則：フレームワークとインフラを疎結合に保つ',
          body: 'Amazon Bedrock AgentCore は「どのエージェントフレームワークでも動く（framework-agnostic）」設計になっています。思考ループのロジックは Claude Agent SDK に任せ、インフラ横断の関心事（隔離・長期記憶・OAuth・ポリシー・監査）は AgentCore のマネージドサービスに委譲することで、将来のモデル更新や機能追加にも強い構成になります。',
        },
      ],
    },
  ],
  quiz: [
    {
      question:
        'Claude Agent SDK と AWS Bedrock AgentCore の役割分担として最も適切な説明はどれですか？',
      options: [
        'AgentCore が思考ループとプロンプト設計を担い、Claude Agent SDK がインフラ隔離とOAuthトークン保管を担う',
        'Claude Agent SDK がエージェントの思考ループ・ツール実行ハーネス・Hooksを担い、AgentCore がmicroVM隔離・長期記憶・MCP統合・認証・ポリシーなどの本番基盤を担う',
        '両者は同じ機能を持つ競合製品なので、どちらか一方だけを選ぶ必要がある',
      ],
      correctIndex: 1,
      explanation:
        'Claude Agent SDK は「エージェントの思考ループとハーネス」、AgentCore は「セキュアな実行基盤・記憶・外部連携・ガバナンス・可観測性」という補完関係にあります。',
    },
    {
      question:
        'Muse型パーソナルAIエージェントで「プロンプトだけで安全性を担保してはいけない」理由は何ですか？',
      options: [
        'プロンプトは確率的に解釈されるため、間接プロンプトインジェクション等で迂回されるリスクがあり、HooksやAgentCore Policyのような決定的制御が不可欠だから',
        'プロンプトが長くなると AWS の課金が停止するため',
        'Claude モデルはシステムプロンプトを無視する仕様だから',
      ],
      correctIndex: 0,
      explanation:
        'メール送信や決済などの破壊的操作は、LLM の判断任せにせず、Claude Agent SDK の Hooks / `canUseTool` と AgentCore Policy（Dogwood/Cedar）による決定的な二重防御で制御するのが最新ベストプラクティスです。',
    },
  ],
};
