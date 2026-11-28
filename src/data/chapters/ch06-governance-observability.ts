import type { Chapter } from '../../types/book';

export const ch06GovernanceObservability: Chapter = {
  id: '06-governance-observability',
  number: '06',
  part: 'Part 2 · AWS AgentCore コア基盤',
  title: '安全性・ガバナンス・可観測性 — 本番運用のための防御線',
  subtitle:
    '「勝手にメールを送信した」「意図しない決済が走った」はパーソナルAIの致命傷です。多層防御（Hooks × Dogwood/Cedar Policy × Guardrails）と、OpenInference / CloudWatch / Evaluations による本番品質管理を学びます。',
  readingMinutes: 8,
  tags: ['AgentCore Policy', 'Dogwood / Cedar', 'Observability', 'Evaluations'],
  keyTakeaways: [
    'アプリ層（Hooks）× ツール境界層（AgentCore Policy）× インフラ層（microVM / Guardrails）の3層防御を設計できる',
    'Dogwood（Cedar互換）ポリシー言語でツール呼び出しを決定的に制御し、LOG_ONLY から ENFORCE へ安全に移行する方法を知る',
    'Claude Agent SDK の OpenInference スパンを CloudWatch Observability と AgentCore Evaluations に接続する仕組みを理解する',
  ],
  sections: [
    {
      id: 'defense-in-depth',
      title: '6.1 パーソナルAIのための3層防御（Defense in Depth）',
      blocks: [
        {
          type: 'paragraph',
          text: '自律エージェントがメールや決済、カレンダー変更などの「副作用のあるアクション」を持つ瞬間から、セキュリティ設計の難易度は一段跳ね上がります。たとえ Claude が優秀でも、受信メールに埋め込まれた間接プロンプトインジェクションによって誤動作する可能性はゼロではありません。そのため、**単一の防御に頼らない3層防御**が必須になります。',
        },
        {
          type: 'diagram',
          diagramId: 'defense-in-depth',
          title: '図 6-1: Claude Agent SDK × AWS AgentCore の3層防御と横断監査',
          caption:
            'LLM の出力を信用せず、アプリ層・Gateway 境界層・インフラ層の3段階で独立した検証を行います。',
        },
      ],
    },
    {
      id: 'agentcore-policy',
      title: '6.2 AgentCore Policy — Dogwood（Cedar互換）による決定的制御',
      blocks: [
        {
          type: 'paragraph',
          text: '2026年3月に登場した **AgentCore Policy** は、AgentCore Gateway を通過するすべてのツール呼び出しを実行直前にインターセプトし、**Dogwood（AWS のオープンソースポリシー言語 Cedar と互換）** で書かれたルールに基づいて許可・拒否を決定的に判定します。自然言語からポリシーを自動生成・検証する機能も備わっています。',
        },
        {
          type: 'code',
          language: 'cedar',
          filename: 'policies/muse_safety.cedar',
          caption: 'Dogwood (Cedar互換) によるツール呼び出しの決定的ポリシー例',
          code: `// 1. 読み取り系ツール（カレンダー確認・メール検索）は認証済みユーザーに許可
permit (
  principal,
  action in [
    AgentCore::Action::"google_calendar__list_events",
    AgentCore::Action::"gmail__search_messages"
  ],
  resource == AgentCore::Gateway::"arn:aws:bedrock-agentcore:us-west-2:123456789012:gateway/muse-gw"
);

// 2. 決済・予約ツールは 10,000円超 または 承認トークン未付与なら強制拒否（forbid は permit より常に優先）
forbid (
  principal,
  action == AgentCore::Action::"travel__book_reservation",
  resource
)
when {
  context.input.amount_jpy > 10000 || !context.input.has("user_approval_token")
};

// 3. 深夜時間帯（23:00〜06:00 JST）の外部メール自動送信をブロック
forbid (
  principal,
  action == AgentCore::Action::"gmail__send_message",
  resource
)
when {
  context.request_time.hour_jst >= 23 || context.request_time.hour_jst < 6
};`,
        },
        {
          type: 'callout',
          variant: 'best-practice',
          title: '本番導入は必ず `LOG_ONLY` モードから始める',
          body: 'AgentCore Policy には `LOG_ONLY` と `ENFORCE` の2つの適用モードがあります。新しいポリシーを追加したら、まず `LOG_ONLY` で数日間の実トラフィックに対して誤検知（正当な操作のブロック）がないかを検証し、問題ないことを確認してから `ENFORCE` へ切り替えるのが安全な運用手順です。',
        },
      ],
    },
    {
      id: 'observability-and-evaluations',
      title: '6.3 AgentCore Observability & Evaluations で品質を可視化・改善する',
      blocks: [
        {
          type: 'paragraph',
          text: 'エージェントは非決定的に動くため、「たまに失敗する」「なぜ30秒もかかったのか分からない」という問題が必ず起きます。**AgentCore Observability** は OpenTelemetry (OTEL) ベースで、Runtime・Memory・Gateway・Policy・Identity の全トレースを **Amazon CloudWatch** に統合可視化します。',
        },
        {
          type: 'paragraph',
          text: '特に嬉しい点として、**Claude Agent SDK は OpenInference 規約（`openinference.span.kind`）で計装**されており、AgentCore Evaluations の公式サポート対象フレームワークに含まれています。これにより、どのスパンが「LLM 推論」でどれが「ツール実行」かを自動分類し、そのまま品質評価へ流し込めます。',
        },
        {
          type: 'table',
          caption: 'AgentCore の運用・品質改善サイクル',
          headers: ['フェーズ', '使用サービス', 'Muse型アプリでの活用'],
          rows: [
            [
              '1. 計測・監査',
              '**AgentCore Observability** + CloudTrail',
              'ユーザーごとのトークン消費量、ツール呼び出し回数、遅延ボトルネック、Policy 拒否ログをリアルタイム追跡',
            ],
            [
              '2. 自動品質評価',
              '**AgentCore Evaluations**（Online / Batch / Dataset）',
              '本番トレースをサンプリングし、タスク達成率・ツール選択の妥当性・ハルシネーションをビルトイン/カスタム評価器で自動採点',
            ],
            [
              '3. 継続的最適化',
              '**AgentCore Optimization**',
              '評価結果とトレースからシステムプロンプトやツール説明文の改善案を生成し、Gateway のトラフィック分割で A/B テスト検証',
            ],
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      question:
        'Claude Agent SDK の `PreToolUse` Hook があるにもかかわらず、さらに AgentCore Policy を Gateway に配置する理由は何ですか？',
      options: [
        'Hooks だけではエージェントコードのバグや別経路からの呼び出しでバイパスされる可能性があるため、ツール境界（Gateway）で独立した決定的ポリシー評価を行う多層防御になるから',
        'Hooks は Python でしか動かないため',
        'AgentCore Policy を使うと LLM の推論速度が 10 倍になるから',
      ],
      correctIndex: 0,
      explanation:
        'アプリ層の Hooks とインフラ境界層の AgentCore Policy（Dogwood/Cedar）を組み合わせることで、片方に実装漏れがあっても安全境界を維持できる多層防御が成立します。',
    },
  ],
};
