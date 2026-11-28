import type { Chapter } from '../../types/book';

export const ch03AgentcoreRuntime: Chapter = {
  id: '03-agentcore-runtime',
  number: '03',
  part: 'Part 2 · AWS AgentCore コア基盤',
  title: 'AgentCore Runtime — セキュアな実行基盤とセッション設計',
  subtitle:
    'Claude Agent SDK はファイル操作やシェル実行を行うため「ユーザーごとの完全隔離」が生命線です。Firecracker microVM によるセッション隔離、最大8時間の非同期実行、そして実運用で必須のコスト最適化手法を学びます。',
  readingMinutes: 8,
  tags: ['AgentCore Runtime', 'microVM', '長時間実行', 'コスト最適化'],
  keyTakeaways: [
    'Lambda や通常の ECS ではなく AgentCore Runtime を選ぶべき技術的理由を理解する',
    'microVM によるセッション隔離・プロトコル契約・双方向ストリーミングの仕組みを押さえる',
    'I/O 待機とアイドルタイムアウト（既定15分）の課金構造を知り、無駄なメモリ課金を防ぐ設計を学ぶ',
  ],
  sections: [
    {
      id: 'why-runtime',
      title: '3.1 なぜ Lambda / ECS ではなく AgentCore Runtime なのか',
      blocks: [
        {
          type: 'paragraph',
          text: 'Claude Agent SDK を本番環境に載せようとすると、従来のサーバーレスやコンテナ基盤では3つの壁にぶつかります。第一に、AWS Lambda は最大実行時間が15分に制限されており、長時間の自律リサーチや予約処理に向きません。第二に、通常の ECS / Fargate コンテナを複数ユーザーで共有すると、エージェントが `Bash` や `Write` ツールを使った際に**他ユーザーのファイルや環境変数へ干渉するセキュリティリスク**が生じます。第三に、WebSocket や SSE によるリアルタイム応答とセッション親和性（Session Stickiness）の構築が煩雑です。',
        },
        {
          type: 'paragraph',
          text: '**Amazon Bedrock AgentCore Runtime** は、まさにこれらの課題を解決するために専用設計されたサーバーレス実行環境です。各セッション（`runtimeSessionId`）ごとに **Firecracker ベースの独立した microVM** が割り当てられ、CPU・メモリ・ファイルシステムがカーネルレベルで完全に隔離されます。',
        },
        {
          type: 'diagram',
          diagramId: 'agentcore-runtime',
          title: '図 3-1: AgentCore Runtime の microVM セッション隔離とライフサイクル',
          caption:
            'セッション単位で独立した microVM が起動し、セッション終了時にはメモリ・ファイルシステムごと安全に破棄されます。',
        },
      ],
    },
    {
      id: 'runtime-capabilities',
      title: '3.2 Muse型アプリで効く Runtime の重要機能',
      blocks: [
        {
          type: 'list',
          items: [
            {
              lead: 'microVM と Instances の2つのコンピュート形態',
              text: '通常はサーバーレスで高速コールドスタートする **microVM** を使います。大量の定常トラフィックや特殊な専有ワークロードには、2026年に拡充された **Instances** コンピュートも選択可能です。なお 2026年6月以降、すべてのランタイムで **MMDSv2**（MicroVM Metadata Service v2）が必須化され、SSRF 対策が強化されています。',
            },
            {
              lead: '最大8時間の長時間・非同期実行',
              text: 'Museのように「ユーザーがアプリを閉じた後も裏で調査・比較・資料作成を続ける」ワークロードに対応。`InvokeAgentRuntime` の非同期パターンやストリーミングと組み合わせることで、タイムアウトを気にせず複雑な多段階タスクを完遂できます。',
            },
            {
              lead: '多様なプロトコル契約と双方向ストリーミング',
              text: 'HTTP（SSE ストリーミング）、MCP、A2A（Agent-to-Agent）、AG-UI の各プロトコル契約をサポート。さらに **WebSocket / WebRTC による双方向ストリーミング**にも対応しているため、音声対話や処理途中の割り込み指示（割り込みキャンセル・追加条件の伝達）も実現できます。',
            },
            {
              lead: 'ファイルシステムマウントと対話シェル',
              text: 'セッション中に外部ストレージをマウントしてユーザーのドキュメントフォルダを安全に読み書きさせる構成も公式サポートされています。',
            },
          ],
        },
      ],
    },
    {
      id: 'runtime-code-pattern',
      title: '3.3 BedrockAgentCoreApp (TypeScript) で Claude Agent SDK をホストする',
      blocks: [
        {
          type: 'paragraph',
          text: 'TypeScript で AgentCore Runtime 用のエージェントを実装するには、公式 npm パッケージ `bedrock-agentcore` の `BedrockAgentCoreApp` を使います。Zod による `requestSchema` バリデーションと、AgentCore Runtime の HTTP プロトコル契約（`POST /invocations` および `GET /ping`）・SSE ストリーミングを標準サポートしています。',
        },
        {
          type: 'code',
          language: 'typescript',
          filename: 'src/index.ts',
          caption: 'bedrock-agentcore (TypeScript SDK) 上で Claude Agent SDK をストリーミング実行する基本構造',
          code: `import { BedrockAgentCoreApp } from "bedrock-agentcore/runtime";
import { query } from "@anthropic-ai/claude-agent-sdk";
import { z } from "zod";

process.env.CLAUDE_CODE_USE_BEDROCK = "1";
process.env.AWS_REGION ??= "us-west-2";

const requestSchema = z.object({
  prompt: z.string().min(1),
  claudeSessionId: z.string().optional(),
});

const app = new BedrockAgentCoreApp({
  invocationHandler: {
    requestSchema,
    process: async function* (request, context) {
      // Runtime のセッションIDと Claude SDK のセッションIDを対応づける
      const runtimeSessionId = context.sessionId;

      const stream = query({
        prompt: request.prompt,
        options: {
          systemPrompt:
            "あなたは Muse 型パーソナルAI秘書です。簡潔かつ正確に実行してください。",
          allowedTools: ["Read", "Write", "WebSearch", "Task"],
          resume: request.claudeSessionId,
        },
      });

      for await (const event of stream) {
        yield {
          runtimeSessionId,
          event,
        };
      }
    },
  },
});

app.run();`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '高速起動の最新ベストプラクティス：Runtime V2 と Direct Code Deployment',
          body: 'Node.js 22+ 向けの **Direct Code Deployment** や `agentcore` CLI を使えば Docker 手動管理なしでデプロイできます。さらに `platformVersion: "V2"` を有効にすると、デプロイ時にコンテナをスナップショット化して各セッションへ高速復元できるため、コールドスタートを約2秒前後まで短縮しつつ未使用メモリの回収によるコスト削減も得られます。',
        },
      ],
    },
    {
      id: 'cost-optimization',
      title: '3.4 実運用で必ず知るべき課金構造とコスト最適化',
      blocks: [
        {
          type: 'paragraph',
          text: 'AgentCore Runtime の課金設計には、知らないと請求額が跳ね上がる重要なポイントがあります。microVM は **vCPU とメモリを秒単位で従量課金**しますが、**LLM の応答待ちや外部 API 呼び出しの I/O 待機中は CPU 課金が無料**になります。これはエージェントにとって非常に有利な仕組みです。',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '落とし穴：「アイドルタイムアウト（既定15分）」中のメモリ課金',
          body: 'I/O 待機中の CPU は無料ですが、**メモリはセッションが終了するまで課金され続けます**。デフォルトのアイドルタイムアウトは15分のため、1分だけチャットして放置すると、残り14分間の待機メモリ代が全コストの6割以上を占めるケースがあります。',
        },
        {
          type: 'checklist',
          title: 'Runtime コスト最適化ベストプラクティス',
          items: [
            {
              label: '非同期タスク完了時の明示的セッション停止',
              detail: 'バックグラウンド処理が完了し結果を保存・通知したら、`StopRuntimeSession` API でセッションを即座に終了させ、15分のアイドル待ちをゼロにする。',
            },
            {
              label: 'ライフサイクル設定のチューニング',
              detail: '短時間の対話セッションが多い用途では、アイドルタイムアウトを 15 分から 3〜5 分程度へ短縮し、長期文脈は次章の AgentCore Memory で復元する。',
            },
            {
              label: 'モデルの階層化（Routing）',
              detail: '計画・複雑な推論は Sonnet クラス、簡単な分類や要約・Bash 補助は Haiku クラス（`ANTHROPIC_SMALL_FAST_MODEL`）へ振り分けて推論トークンコストを抑える。',
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      question:
        'AgentCore Runtime のコスト構造において、短時間セッションが多いアプリで特に注意すべき点はどれですか？',
      options: [
        'LLM からの応答を待つ I/O 待機中も常にフル CPU 課金が発生する',
        'I/O 待機中は CPU 課金が無料だが、セッション終了（既定15分のアイドルタイムアウト）までメモリ課金が続くため、タイムアウト調整や明示的停止が重要',
        '1回起動すると最低24時間分の固定料金がかかる',
      ],
      correctIndex: 1,
      explanation:
        'I/O 待機中の CPU 無料は大きなメリットですが、アイドル状態のメモリ課金が積み重なりやすいため、タスク完了後の `StopRuntimeSession` やタイムアウト短縮が効果的です。',
    },
  ],
};
