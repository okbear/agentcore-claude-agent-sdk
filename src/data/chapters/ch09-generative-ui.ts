import type { Chapter } from '../../types/book';

export const ch09GenerativeUi: Chapter = {
  id: '09-generative-ui',
  number: '09',
  part: 'Part 4 · 発展編（次世代UI）',
  title: 'Generative UI 発展編 — AG-UI / A2UI と Claude Agent SDK の統合',
  subtitle:
    'テキストだけのチャット欄を超えて、状況に応じた比較カード・承認フォーム・インタラクティブUIを動的に届ける Generative UI。AG-UI と A2UI 1.0 の関係、AgentCore Runtime のネイティブ対応、Claude Agent SDK (TS) での実装方法を解説します。',
  readingMinutes: 9,
  tags: ['Generative UI', 'AG-UI', 'A2UI 1.0', 'CopilotKit', 'AgentCore AG-UI'],
  keyTakeaways: [
    'Generative UI の3つの型（Controlled / Declarative / Open-ended）と安全性の違いを理解する',
    'AG-UI（イベント通信層）と A2UI 1.0（宣言的UI仕様）が競合ではなく補完関係であることを把握する',
    'Amazon Bedrock AgentCore Runtime の AG-UI ネイティブ対応と、Claude Agent SDK (TS) での組み合わせ方を理解する',
  ],
  sections: [
    {
      id: 'beyond-chat-wall',
      title: '9.1 「チャットの壁」を超える Generative UI の3つの型',
      blocks: [
        {
          type: 'paragraph',
          text: 'Muse型パーソナルAIエージェントを使っていると、必ず「テキストの壁（Chat Wall）」にぶつかります。たとえばフライト候補3案の比較、複数日の会議日程ピッカー、メール送信前の最終承認フォームなどを延々とマークダウンの文章でやり取りするのはストレスが大きく、スマホでは特に操作しづらくなります。',
        },
        {
          type: 'paragraph',
          text: 'この課題を解決するのが **Generative UI（生成UI）** です。エージェントが会話の文脈に応じて最適なインタラクティブ UI を動的に提示する仕組みで、2026年現在は自由度と安全性のバランスによって **3つのアプローチ** に整理されています。',
        },
        {
          type: 'table',
          caption: 'Generative UI の3つのスペクトラムと代表プロトコル',
          headers: ['タイプ', '仕組み', '代表技術', 'メリット / 向いている用途'],
          rows: [
            [
              '**1. Controlled（制御型）**',
              'フロント側で事前に作った React コンポーネントを、エージェントのツール呼び出しに応じて表示',
              '**AG-UI**（Tool Rendering / `useFrontendTool`）',
              'デザイン統一性・安全性が最高。承認カード、フライト比較カードなど定番 UX に最適',
            ],
            [
              '**2. Declarative（宣言型）**',
              'エージェントが「コンポーネントカタログ」から部品を選び、構造化 JSON（JSONL）で UI レイアウトを動的合成',
              '**A2UI 1.0**（Google 主導）/ Open-JSON-UI',
              '実行コード（HTML/JS）を送らないため安全かつ Web/iOS/Android 共通。動的フォームや集計ダッシュボードに最適',
            ],
            [
              '**3. Open-ended（自由生成型）**',
              'ツールや MCP サーバーが完成 HTML を返し、サンドボックス `iframe` 内で描画',
              '**MCP Apps**（MCP-UI）',
              '表現の自由度が最大。サードパーティ固有の高度な可視化や独自ウィジェット向け',
            ],
          ],
        },
      ],
    },
    {
      id: 'agui-vs-a2ui',
      title: '9.2 AG-UI と A2UI 1.0 はどう違うのか？（競合ではなく上下レイヤー）',
      blocks: [
        {
          type: 'paragraph',
          text: '名前が似ているため混同されがちですが、**AG-UI** と **A2UI** は競合ではなく、**「運ぶ仕組み（Transport）」と「運ばれる UI 仕様（Payload）」という明確な上下の補完関係**にあります。AI エージェント界の標準プロトコル全体で見ると、次のように綺麗に役割が分かれます。',
        },
        {
          type: 'list',
          items: [
            {
              lead: 'MCP（Model Context Protocol）',
              text: 'エージェント ↔ 外部ツール・データソース（AgentCore Gateway が担当）',
            },
            {
              lead: 'A2A（Agent-to-Agent Protocol）',
              text: 'エージェント ↔ 別のエージェント（マルチエージェント連携）',
            },
            {
              lead: 'AG-UI（Agent-User Interaction Protocol）',
              text: 'エージェント ↔ フロントエンド間の **リアルタイム双方向イベント通信プロトコル**。テキストストリーミング、ツール実行状況、Shared State（画面状態の共有）、HITL 承認待ちイベントなどを SSE で標準化します。',
            },
            {
              lead: 'A2UI 1.0（Agent-to-User Interface）',
              text: 'Google 主導で 2026年11月に 1.0 が安定版となった **宣言的 Generative UI のデータ仕様**。HTML/JS を生成させる代わりに、安全な JSONL（および高速・省トークンな A2UI Express）で UI 構造とデータバインディングを記述し、クライアント側の信頼済みコンポーネントでネイティブ描画します。',
            },
          ],
        },
        {
          type: 'diagram',
          diagramId: 'generative-ui-stack',
          title: '図 9-1: Claude Agent SDK × AgentCore Runtime × AG-UI × A2UI 1.0 の全体構成',
          caption:
            'AgentCore Runtime が AG-UI プロトコルを透過プロキシとしてネイティブ処理し、Claude Agent SDK からのイベントや A2UI JSONL をフロントエンドのデザインシステムへ安全に届けます。',
        },
      ],
    },
    {
      id: 'claude-sdk-and-agentcore-support',
      title: '9.3 Claude Agent SDK と AgentCore Runtime は対応している？',
      blocks: [
        {
          type: 'paragraph',
          text: '結論から言うと、**どちらも実戦レベルで対応しています**。',
        },
        {
          type: 'list',
          items: [
            {
              lead: 'AgentCore Runtime 側（ネイティブ対応）',
              text: '2026年6月から AgentCore Runtime は **AG-UI プロトコル契約**（HTTP / MCP / A2A / AG-UI の4本柱の1つ）をネイティブサポートしています。デプロイ時にプロトコルを `AG-UI` に指定するだけで、認証・microVM セッション隔離・オートスケール・Observability を維持したまま AG-UI の SSE イベントストリームをそのままクライアントへ流せます。',
            },
            {
              lead: 'Claude Agent SDK 側（公式アダプター対応）',
              text: 'Claude Agent SDK 自体は純粋なエージェントハーネスですが、**AG-UI / CopilotKit 側が Claude Agent SDK（TypeScript / Python 両対応）の公式アダプター（`@ag-ui/...`）を提供**しています。さらに AWS 公式の Fullstack AgentCore Solution Template（FAST）でも Claude Agent SDK × AG-UI パターンが案内されており、A2UI 1.0 のツールセットもそのまま組み込めます。',
            },
          ],
        },
        {
          type: 'tabs',
          tabs: [
            {
              label: 'A2UI 1.0 宣言的ペイロード例',
              summary:
                'エージェントが返すのは HTML ではなく、このような「信頼済みコンポーネントカタログ」を参照する純粋な JSON データです。Web（React）でも iOS（React Native / Flutter）でもネイティブ品質で描画されます。',
              language: 'json',
              code: `{
  "surfaceId": "approval-mail-01",
  "components": [
    {
      "id": "card",
      "type": "ApprovalCard",
      "props": {
        "title": "メール送信の最終確認",
        "recipient": "tanaka@example.com",
        "subject": "来週の大阪出張・日程候補のご連絡",
        "preview": "12/3(木) 14:00〜 または 12/4(金) 10:00〜 で調整可能です。"
      },
      "children": ["approveBtn", "editBtn"]
    },
    {
      "id": "approveBtn",
      "type": "Button",
      "props": { "label": "この内容で送信する", "variant": "primary" },
      "action": { "name": "confirm_send_email", "payload": { "draftId": "d_902" } }
    },
    {
      "id": "editBtn",
      "type": "Button",
      "props": { "label": "文面を修正する", "variant": "secondary" },
      "action": { "name": "request_revision", "payload": { "draftId": "d_902" } }
    }
  ]
}`,
            },
            {
              label: 'Frontend (React + CopilotKit)',
              summary:
                'フロントエンド側では、自社デザインシステムのコンポーネントをカタログとして登録し、AG-UI 経由で届くツール呼び出しや A2UI イベントを安全に描画します。',
              language: 'tsx',
              code: `import { CopilotKit, useFrontendTool } from "@copilotkit/react-core";
import { ApprovalCard } from "@/components/ApprovalCard";

export function MuseChatWorkspace({ runtimeUrl, jwt }: { runtimeUrl: string; jwt: string }) {
  return (
    <CopilotKit
      runtimeUrl={runtimeUrl}
      headers={{ Authorization: \`Bearer \${jwt}\` }}
    >
      <ApprovalGateRenderer />
    </CopilotKit>
  );
}

// Controlled Generative UI（HITL 承認カード）の登録例
function ApprovalGateRenderer() {
  useFrontendTool({
    name: "request_email_approval",
    description: "メール送信前にユーザーへ承認カードを提示する",
    parameters: [
      { name: "recipient", type: "string", required: true },
      { name: "subject", type: "string", required: true },
      { name: "bodyPreview", type: "string", required: true },
    ],
    renderAndWaitForResponse: ({ args, respond }) => (
      <ApprovalCard
        recipient={args.recipient}
        subject={args.subject}
        preview={args.bodyPreview}
        onApprove={() => respond?.({ approved: true })}
        onReject={() => respond?.({ approved: false })}
      />
    ),
  });

  return null;
}`,
            },
          ],
        },
      ],
    },
    {
      id: 'muse-generative-ui-strategy',
      title: '9.4 Muse型アプリでの実践的な導入戦略',
      blocks: [
        {
          type: 'callout',
          variant: 'best-practice',
          title: '最初から全部を動的生成しない：「ハイブリッド構成」が最も失敗しない',
          body: 'Muse型アプリで最もUXが安定するのは、① **承認カード・OAuth同意カード・スケジュール提案カード**のような高頻度・高リスクUIは **Controlled（AG-UI の事前定義コンポーネント）** で堅牢に作り、② **旅行プラン比較・家計レポート・タスク整理ボード**のような毎回項目が変わる画面に **Declarative（A2UI 1.0）** を使うハイブリッド構成です。HTML を直接生成させる Open-ended 型は、セキュリティ境界（サンドボックス iframe）が必要な限定用途にとどめるのが 2026年のベストプラクティスです。',
        },
      ],
    },
    {
      id: 'go-ecs-passthrough-architecture',
      title: '9.5 実践構成案：React (Vite SPA) × 既存 Go ECS（自社認証＆AG-UIパススルー）× AgentCore Runtime',
      blocks: [
        {
          type: 'paragraph',
          text: 'フロントエンドは Next.js である必要はなく、**素の React（Vite SPA）** で問題なく動きます。さらに「社内の認証ライブラリが Go のみ」「すでに既存のエージェント（例：Gemini ベース）が Go + ECS で稼働している」という現場では、**既存の Go ECS サービスに AG-UI パススルー用のルートを 1 本追加する構成**が最も低コストかつ安全に導入できます。',
        },
        {
          type: 'diagram',
          diagramId: 'go-ecs-agui-passthrough',
          title: '図 9-2: React SPA × 既存 Go ECS（認証＆AG-UI SSE パススルー）× AgentCore Runtime (TS) 構成案',
          caption:
            '既存の Go 認証ミドルウェアと ALB/VPC 資産をそのまま活かしつつ、新ルート `/api/v2/agui` だけを AgentCore Runtime へ SigV4 パススルーすることで、既存エージェントからの段階移行（Strangler Fig）を実現します。',
        },
        {
          type: 'code',
          language: 'go',
          filename: 'internal/handler/agui_proxy.go',
          caption: '既存 Go ECS サービスに追加する AG-UI SSE パススルーハンドラー（ハートビート＆Flush 対応）',
          code: `func (h *Handler) ProxyAGUI(w http.ResponseWriter, r *http.Request) {
    // 1. 既存の自社 Go 認証ライブラリでユーザー検証
    user, err := h.companyAuth.VerifyRequest(r)
    if err != nil {
        http.Error(w, "unauthorized", http.StatusUnauthorized)
        return
    }

    // 2. SSE ヘッダー設定 & WriteDeadline 解除（長時間タスクで切断させない）
    w.Header().Set("Content-Type", "text/event-stream")
    w.Header().Set("Cache-Control", "no-cache")
    w.Header().Set("Connection", "keep-alive")
    w.Header().Set("X-Accel-Buffering", "no")
    rc := http.NewResponseController(w)
    _ = rc.SetWriteDeadline(time.Time{})

    // 3. ECS タスクロール (SigV4) で AgentCore Runtime (AG-UI) を呼び出す
    //    クライアントからの Actor-Id 偽装を防ぐため Go 側で必ず上書き付与する
    upstream, err := h.invokeAgentCoreAGUI(r.Context(), user.ID, r.Body)
    if err != nil {
        http.Error(w, "upstream error", http.StatusBadGateway)
        return
    }
    defer upstream.Close()

    // 4. ALB の 60 秒アイドル切断を防ぐための SSE コメントハートビート
    done := make(chan struct{})
    defer close(done)
    var mu sync.Mutex
    go func() {
        ticker := time.NewTicker(25 * time.Second)
        defer ticker.Stop()
        for {
            select {
            case <-ticker.C:
                mu.Lock()
                _, _ = w.Write([]byte(": keep-alive\\n\\n"))
                _ = rc.Flush()
                mu.Unlock()
            case <-done:
                return
            }
        }
    }()

    // 5. AG-UI イベントストリームをチャンクごとに即座にフラッシュ転送
    buf := make([]byte, 4096)
    for {
        n, readErr := upstream.Read(buf)
        if n > 0 {
            mu.Lock()
            _, writeErr := w.Write(buf[:n])
            _ = rc.Flush()
            mu.Unlock()
            if writeErr != nil {
                return
            }
        }
        if readErr != nil {
            return
        }
    }
}`,
        },
        {
          type: 'checklist',
          title: '既存 Go ECS パススルー導入時の4つの確認ポイント',
          items: [
            {
              label: 'ECS タスクロールに IAM 権限を 1 つ追加',
              detail: '既存 ECS タスクロールへ `bedrock-agentcore:InvokeAgentRuntime` を付与すれば、SigV4 でそのまま接続可能（固定キー不要）。',
            },
            {
              label: 'ALB の Idle Timeout と SSE ハートビート',
              detail: 'ALB 既定の 60 秒無通信切断を防ぐため、Idle Timeout を 300〜600 秒へ延長し、25 秒ごとの `: keep-alive\\n\\n` も併用する。',
            },
            {
              label: 'Go `http.Server.WriteTimeout` のハンドラー単位解除',
              detail: 'サーバー全体に `WriteTimeout` が設定されていても、SSE ハンドラー内で `SetWriteDeadline(time.Time{})` を呼んで長時間ストリームを保護する。',
            },
            {
              label: '認証済み `userId` の上書き伝播',
              detail: 'ブラウザから送られたヘッダーは信用せず、Go 認証ライブラリで確定した `user.ID` を `X-Amzn-Bedrock-AgentCore-Runtime-Custom-Actor-Id` に上書きして渡す。',
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      question: 'AG-UI と A2UI の役割の違いとして正しい説明はどれですか？',
      options: [
        'AG-UI はエージェントとフロントエンド間の双方向イベント通信プロトコル（Transport）、A2UI は安全に UI 構造を記述する宣言的 JSON 仕様（Payload）であり、組み合わせて使う',
        'AG-UI は Python 専用、A2UI は TypeScript 専用の競合規格である',
        'A2UI は生の JavaScript コードをフロントエンドへ送信して `eval()` で実行する仕組みである',
      ],
      correctIndex: 0,
      explanation:
        'AG-UI が SSE による双方向イベント・状態同期の通信路を担い、その上を流れる宣言的 UI データ形式として A2UI 1.0 を組み合わせるのがモダンな構成です。',
    },
    {
      question:
        'A2UI 1.0 が「生の HTML/JS をエージェントに生成させる方式」よりマルチプラットフォーム・セキュリティ面で優れている理由はどれですか？',
      options: [
        '実行可能コードではなく純粋な宣言的 JSON データのみを送り、クライアント側が自社の信頼済みネイティブコンポーネントで描画するため、XSS リスクを防ぎつつ Web/iOS/Android でブランド統一できるから',
        'ネットワーク通信を一切使わずにオフラインで動くから',
        'CSS を完全に無視して白黒テキストだけを表示するから',
      ],
      correctIndex: 0,
      explanation:
        '「何を表示するか（意図）」と「どう描画するか（実装）」を分離することで、セキュリティ境界と自社デザインシステムの一貫性を両立できます。',
    },
  ],
};
