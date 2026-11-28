import type { Chapter } from '../../types/book';

export const ch07DesignPatterns: Chapter = {
  id: '07-design-patterns',
  number: '07',
  part: 'Part 3 · 実践設計パターン',
  title: '実践設計パターン集 — Muse型アプリのための5大アーキテクチャパターン',
  subtitle:
    'ここまでの基礎要素を組み合わせて、Museのような体験を実際に成立させる5つの定番設計パターンと、陥りがちなアンチパターンを対比しながら解説します。',
  readingMinutes: 10,
  tags: ['設計パターン', '非同期実行', 'HITL承認', 'プロアクティブ提案', 'Browser/Sandbox'],
  keyTakeaways: [
    '非同期バックグラウンド実行・Subagents並列化・HITL承認ゲート・先回り提案・Browser/Sandbox併用の5パターンを自在に使い分けられる',
    'それぞれのパターンでどの AgentCore コンポーネントと Claude Agent SDK 機能を組み合わせるかが明確になる',
    '本番で失敗しやすいアンチパターンを事前に回避できる',
  ],
  sections: [
    {
      id: 'patterns-map',
      title: '7.1 Muse型アプリを構成する5大パターンの全体像',
      blocks: [
        {
          type: 'paragraph',
          text: 'Muse型パーソナルAIエージェントの「魔法のような体験」は、実は5つの再現可能なアーキテクチャパターンの組み合わせで作られています。すべてを最初から入れる必要はありませんが、それぞれの責務と組み合わせ方を知っておくことで、拡張性の高い設計ができます。',
        },
        {
          type: 'diagram',
          diagramId: 'design-patterns-overview',
          title: '図 7-1: Muse型アプリを支える5大アーキテクチャパターン',
          caption:
            'フロントエンドの UX とバックエンドの AgentCore / Claude Agent SDK の各機能を結ぶ5つの実践パターン。',
        },
      ],
    },
    {
      id: 'five-patterns-detail',
      title: '7.2 各パターンの詳細設計と実装のポイント',
      blocks: [
        {
          type: 'tabs',
          tabs: [
            {
              label: '01. 非同期バックグラウンド',
              summary:
                'ユーザーが「出張プランを比較してまとめておいて」と送ってアプリを閉じても、裏側でエージェントが調査・整理を完遂し、完了時にプッシュ通知を送るパターンです。',
              points: [
                '**受付と実行の分離**: API Gateway → Lambda がジョブを DynamoDB に `RUNNING` で登録し、SQS または非同期呼び出しで AgentCore Runtime を起動して即座に `202 Accepted` を返す。',
                '**長時間維持**: AgentCore Runtime の microVM は最大8時間維持できるため、数十ステップに及ぶ Web 調査やファイル生成もタイムアウトしない。',
                '**完了通知と即時停止**: 完了したら結果を S3 / DynamoDB / AgentCore Memory に保存し、APNs / FCM で通知。最後に `StopRuntimeSession` を呼んでアイドル課金を切る。',
              ],
            },
            {
              label: '02. オーケストレーター × Subagents',
              summary:
                '1つの巨大なエージェントに全タスクをやらせるのではなく、メインエージェント（司令塔）が目的別の Subagents を並列起動してコンテキストを分離するパターンです。',
              points: [
                '**コンテキスト汚染の防止**: 「フライト調査」「ホテル比較」「カレンダー空き確認」をそれぞれ Subagent に任せると、大量の検索ノイズがメインセッションに残らない。',
                '**最小権限の分離**: 調査 Subagent には `WebSearch` のみ、予定確認 Subagent には読み取り専用カレンダーツールのみを許可し、書き込み権限をメインに限定する。',
                '**モデル最適化**: サブエージェントに高速・低コストな Haiku モデルを指定することで、並列実行時のレイテンシとコストを大幅に削減できる。',
              ],
              language: 'python',
              code: `agents = {
    "flight_researcher": AgentDefinition(
        description="フライト候補と価格を調査する専門エージェント",
        prompt="条件に合う上位3便を比較表で返してください。",
        tools=["WebSearch", "WebFetch"],
        model="haiku",
    ),
    "calendar_checker": AgentDefinition(
        description="ユーザーの空き時間と移動制約を確認する専門エージェント",
        prompt="指定期間の空き枠と前後の移動時間を箇条書きで返してください。",
        tools=["mcp__agentcore_gateway__google_calendar__list_events"],
        model="haiku",
    ),
}`,
            },
            {
              label: '03. HITL 承認ゲート',
              summary:
                'メール送信・予約確定・課金など不可逆な操作の直前で実行を安全に一時停止し、ユーザーに承認カードを提示してから再開するパターンです。',
              points: [
                '**二重ロック**: Claude Agent SDK の `canUseTool` / `PreToolUse` Hook で実行を保留し、同時に AgentCore Policy でも `user_approval_token` 無しの実行を強制拒否する。',
                '**セッション一時停止と再開**: 承認待ち状態（実行予定ツール名・引数プレビュー・`claude_session_id`）を DB に保存して一旦 Runtime セッションを終了（課金停止）。',
                '**承認後の再開**: ユーザーがスマホで「承認」をタップしたら、署名済み承認トークンを添えて `resume=claude_session_id` でセッションを再開し、操作を完遂する。',
              ],
            },
            {
              label: '04. プロアクティブ先回り提案',
              summary:
                'ユーザーから話しかけられるのを待たず、毎朝7時や重要な会議の1時間前にエージェントが自律起動して「今日のブリーフィング」や「事前準備の提案」を届けるパターンです。',
              points: [
                '**スケジュール起動**: Amazon EventBridge Scheduler でユーザーごとの設定時刻に起動。',
                '**記憶 × 最新情報の統合**: AgentCore Memory（LTM の嗜好・進行中プロジェクト）と AgentCore Gateway（本日のカレンダー・未読重要メール）を掛け合わせて優先タスクを抽出。',
                '**通知疲れの防止**: 「本当に今知らせるべき価値があるか」を軽量モデルで事前判定し、重要度が低い日は通知をスキップするフィルターを入れる。',
              ],
            },
            {
              label: '05. Browser & Code Interpreter 併用',
              summary:
                '公式 API が存在しないレストラン予約サイトや社内ポータルの操作、あるいは添付 CSV/Excel の複雑な集計を安全なクラウドサンドボックスに委譲するパターンです。',
              points: [
                '**AgentCore Browser**: Playwright / Nova Act ベースの隔離クラウドブラウザ。**Live View** 機能を使えば、ログインや確認画面だけユーザーにリアルタイム表示して引き継ぐことも可能。',
                '**AgentCore Code Interpreter**: Python / JS / TS の隔離実行環境。LLM の暗算に頼らず、家計簿集計・グラフ生成・PDF レポート作成を正確なコード実行で完結させる。',
                '**セキュリティ境界**: 未知のWebサイト閲覧やユーザーアップロードファイルの解析をメイン Runtime から分離することで、影響範囲を局所化できる。',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'anti-patterns',
      title: '7.3 よくあるアンチパターンとベストプラクティス対比',
      blocks: [
        {
          type: 'table',
          caption: 'エージェント設計で陥りがちなアンチパターンと推奨設計',
          headers: ['アンチパターン（やりがち）', '起きる問題', '推奨ベストプラクティス'],
          rows: [
            [
              '全連携アプリのツール（100個以上）を毎回すべてコンテキストへ投入',
              'トークンコスト爆増・ツール誤選択・応答遅延',
              'AgentCore Gateway の **Semantic Tool Search** + Subagents によるツール分離',
            ],
            [
              '「送信前に必ず確認して」とプロンプトだけでお願いする',
              '間接プロンプトインジェクションや長い会話後の忘却で誤送信が発生',
              '**Hooks (`PreToolUse`)** + **AgentCore Policy (Dogwood/Cedar)** の決定的二重ロック',
            ],
            [
              '承認待ちの間も microVM セッションを起動したままポーリング待機',
              'ユーザーが数時間気づかないとメモリ課金が積み上がる',
              '承認待ち状態とセッションIDを外部DBへ保存して **Runtime セッションを停止**、承認後に `resume`',
            ],
            [
              'すべての処理を最高性能モデル（Opus/Sonnet）1本で回す',
              '単純な分類・要約・検索整形まで高コスト・低速になる',
              'メイン計画は Sonnet、サブエージェントや補助処理は Haiku へ階層ルーティング',
            ],
            [
              'ログを取らずにプロンプトを勘で書き換え続ける',
              '別ケースでデグレードしても気づけず品質が安定しない',
              '**Observability (OpenInference)** + **AgentCore Evaluations** のデータセット評価を CI/CD に組み込む',
            ],
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      question:
        'HITL（Human-in-the-Loop）承認待ちの実装において、コストとUXの両面から最も優れている設計はどれですか？',
      options: [
        'ユーザーが承認ボタンを押すまで、最大8時間 microVM を起動したままスリープ待機する',
        '承認待ちの操作内容とセッションIDを外部ストアに保存して一度 Runtime セッションを停止し、承認後に署名トークン付きで `resume` 再開する',
        '承認待ちをやめて、すべてのメールを自動送信する',
      ],
      correctIndex: 1,
      explanation:
        '承認待ちは数分〜数時間かかることもあるため、状態を永続化してセッションを一旦閉じることでメモリ課金を抑えつつ、再開時に文脈を完全復元できます。',
    },
  ],
};
