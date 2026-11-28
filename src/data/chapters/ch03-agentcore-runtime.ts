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
          title: '高速起動の最新ベストプラクティス：Runtime V2（スナップショット復元）',
          body: '`platformVersion: "V2"` を有効にすると、デプロイ時にコンテナ（または ZIP 環境）を一度初期化してスナップショット化し、各セッションへ高速復元できます。コールドスタートを約2秒前後まで短縮しつつ、未使用メモリの自動回収によるコスト削減も得られます。',
        },
      ],
    },
    {
      id: 'deploy-comparison',
      title: '3.4 デプロイ方式の比較：Direct Code Deployment (ZIP) vs コンテナ方式',
      blocks: [
        {
          type: 'paragraph',
          text: 'AgentCore Runtime へのデプロイ方法は大きく **Direct Code Deployment（CodeZip / ZIP）** と **コンテナ方式（Docker / ECR）** の 2 種類があります。どちらも `BedrockAgentCoreApp` のコード自体は完全に同じまま切り替え可能です。',
        },
        {
          type: 'table',
          caption: 'Direct Code Deployment (ZIP) と コンテナ方式（Docker / CodeBuild）の Pros / Cons 比較',
          headers: ['比較項目', 'Direct Code Deployment (ZIP)', 'コンテナ方式（Docker / ECR）'],
          rows: [
            [
              '**デプロイ速度（2回目以降）**',
              '◎ 約 10 秒と高速（S3 へ ZIP アップロードのみ）',
              '○ 約 30 秒前後（イメージビルド＋ECR プッシュ）',
            ],
            [
              '**パッケージサイズ上限**',
              '△ 圧縮 250 MB / 展開 750 MB まで',
              '◎ 最大 2 GB まで',
            ],
            [
              '**OS ツール・CLI の追加**',
              '✕ 不可（マネージド Node.js 22 環境固定）',
              '◎ 自由（`git` / `jq` / `ripgrep` / `python3` 等を Dockerfile で同梱）',
            ],
            [
              '**arm64 ネイティブ依存の扱い**',
              '△ 手元が macOS / x86_64 だと `--arch=arm64 --platform=linux` や権限 `755` に注意が必要',
              '◎ CodeBuild や `docker buildx` で Linux arm64 イメージを完全再現でき事故が起きにくい',
            ],
            [
              '**Runtime V2 環境変数上限**',
              '△ 1.5 KB まで',
              '○ 2.5 KB まで（V1 はどちらも 4 KB）',
            ],
            [
              '**運用の手軽さ**',
              '◎ Docker・ECR 不要で学習コスト最小',
              '○ `agentcore` CLI を使えばローカル Docker 不要で CodeBuild 自動ビルド可能',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'best-practice',
          title: '結論：Claude Agent SDK × Muse型アプリのベストプラクティスは「コンテナ方式」',
          body: 'AWS の一般的な推奨は「軽量エージェントなら ZIP から始め、必要に応じてコンテナへ」ですが、**Claude Agent SDK を使う場合は最初からコンテナ方式（`agentcore` CLI + CodeBuild による arm64 ビルド）を選ぶのがベストプラクティス**です。理由は3つ：① Claude Agent SDK はネイティブバイナリを同梱するため ZIP だと arm64 環境差異でハマりやすい、② `Bash` ツールや Skills スクリプトで使う `ripgrep` / `jq` / `git` 等を Dockerfile で確実に同梱できる、③ Runtime V2 を使えばコンテナでも起動速度は十分速い、ためです。逆に「`Bash` を一切使わず MCP Gateway 呼び出しだけの超軽量エージェント」なら ZIP が最速です。',
        },
        {
          type: 'code',
          language: 'dockerfile',
          filename: 'services/agent-runtime/Dockerfile',
          caption: 'TypeScript + Claude Agent SDK 向けの最小 arm64 Dockerfile 例',
          code: `FROM --platform=linux/arm64 public.ecr.aws/docker/library/node:22-slim

# Claude Agent SDK の Built-in Tools / Skills が活用する最小 CLI 群
RUN apt-get update && apt-get install -y --no-install-recommends \\
    ca-certificates curl git jq ripgrep \\
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

COPY dist ./dist
COPY .claude ./.claude

# AgentCore Runtime の標準ポート（8080）で待ち受け
EXPOSE 8080
ENV NODE_ENV=production
CMD ["node", "dist/index.js"]`,
        },
      ],
    },
    {
      id: 's3-filesystem-workspace',
      title: '3.5 S3 ファイルシステムマウント — LLM に「永続する専用ローカル PC」を持たせる',
      blocks: [
        {
          type: 'paragraph',
          text: 'Claude Agent SDK の LLM から見ると、AgentCore Runtime の microVM 1 台は **自分専用の Linux ローカルマシン**（最大 2 vCPU / 8 GB メモリ / ローカルストレージ 1 GB）に見えます。ただし microVM のローカルディスクは **セッション終了時に丸ごと破棄される（エフェメラル）** ため、Muse型アプリのように「ユーザーが保存した資料や作業メモを翌日も引き継ぐ」には、S3 等をワークスペースとして永続化する設計が必要です。',
        },
        {
          type: 'table',
          caption: 'ユーザーワークスペース永続化の3つの実装パターン',
          headers: ['方式', '仕組み', 'Pros / Cons と向いている用途'],
          rows: [
            [
              '**1. Amazon S3 Files / EFS マネージドマウント**',
              'Runtime の `--filesystem-configurations` に S3 Files（または EFS）のアクセスポイントを指定し、起動時に自動で `/mnt/...` へマウント',
              '◎ コード 1 行目から POSIX ファイルとして利用可能。△ VPC 設定が必要。マルチエージェントでの共有ワークスペースや大容量ファイルに最適',
            ],
            [
              '**2. コンテナ内 FUSE マウント**',
              'Runtime の FUSE サポートを使い、セッション開始時に Mountpoint for Amazon S3 等でユーザー専用プレフィックスを動的マウント',
              '◎ `actorId` ごとに動的なマウント先を切り替えやすい。△ コンテナ構成・FUSE 権限の設計が必要',
            ],
            [
              '**3. セッション開始時 S3 Sync ＋ 終了時書き戻し**',
              '起動時に `s3://bucket/{actorId}/` をローカル `/workspace` へ同期し、ターン終了・セッション終了時に変更分を S3 へ書き戻す',
              '◎ VPC 不要・ローカルディスク速度で `ripgrep`/`git` が爆速・ユーザー分離が最も単純で確実。小〜中規模ワークスペース（〜数百 MB）の定番',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'マルチユーザー構成の落とし穴：共有マウントをそのまま `Bash` に見せない',
          body: '全ユーザー共通の S3 Files マウントポイント（例：`/mnt/s3data`）をそのままエージェントへ渡すと、`Bash` ツールで `ls /mnt/s3data/other-user/` のように**他人のワークスペースを覗ける危険**があります。マルチユーザーアプリでは必ず ① `s3://muse-workspaces/{actorId}/` のように **ユーザー単位でプレフィックスを隔離してマウント／同期する**、② Claude Agent SDK の `cwd` をそのユーザー専用ディレクトリへ固定し、`PreToolUse` Hook で `../` 等のパス外アクセスをブロックする、の二段構えを徹底してください。',
        },
      ],
    },
    {
      id: 'cost-optimization',
      title: '3.6 実運用で必ず知るべき課金構造とコスト最適化',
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
