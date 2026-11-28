import type { Chapter } from '../../types/book';

export const ch02ClaudeAgentSdk: Chapter = {
  id: '02-claude-agent-sdk',
  number: '02',
  part: 'Part 1 · 基礎と全体像',
  title: 'Claude Agent SDK の核心 — エージェントループと制御メカニズム',
  subtitle:
    'Claude Code の心臓部をライブラリとして切り出した Claude Agent SDK。その設計思想「エージェントにコンピュータを与える」から、Loop・Tools・Hooks・Permissions・Sessions・Subagents・Skills の実践的な使い方までを解説します。',
  readingMinutes: 9,
  tags: ['Claude Agent SDK', 'Agent Loop', 'Hooks', 'Subagents', 'MCP'],
  keyTakeaways: [
    'Client SDK（Messages API 直接呼び出し）と Claude Agent SDK の決定的な違いを理解する',
    'Hooks と Permissions を使い「プロンプトではなくコードで決定的に制御する」パターンを身につける',
    'Sessions / Subagents / Skills / MCP を組み合わせて Amazon Bedrock 上で動かす最小実装を把握する',
  ],
  sections: [
    {
      id: 'give-agent-a-computer',
      title: '2.1 「エージェントにコンピュータを与える」設計思想',
      blocks: [
        {
          type: 'paragraph',
          text: 'Anthropic は 2025年秋に「Claude Code SDK」を **Claude Agent SDK** へ改称しました。単なるコーディング補助にとどまらず、リサーチ・メール整理・データ分析・業務自動化といった汎用エージェント開発の標準基盤として位置づけたためです。',
        },
        {
          type: 'paragraph',
          text: 'その設計思想は一言でいえば **「エージェントにコンピュータを与える（Give agents a computer）」** です。従来の LLM アプリは、開発者がすべてのツール呼び出しループやファイル処理を手書きしていました。Claude Agent SDK は、ファイル読み書き・コマンド実行・検索・コンテキスト管理・自己修正ループを備えた「Claude Code のハーネス」をそのまま Python (`claude-agent-sdk`) と TypeScript (`@anthropic-ai/claude-agent-sdk`) から呼び出せるようにしています。',
        },
        {
          type: 'table',
          caption: 'Anthropic の主要ツール群の使い分け（2026年時点）',
          headers: ['ツール', '向いている用途', '何が組み込まれているか'],
          rows: [
            [
              '**Client SDK** (`anthropic`)',
              '単純な1回限りの推論や、独自ループを完全自作したい場合',
              'Messages API の直接呼び出しのみ。ツールループやセッション管理は自前実装',
            ],
            [
              '**Claude Agent SDK**',
              '自社のクラウド（AWS AgentCore 等）上で本格的な自律エージェントを構築する場合',
              'Agent Loop、Built-in Tools、Hooks、Permissions、Sessions、Subagents、Skills、MCP',
            ],
            [
              '**Claude Code CLI**',
              '開発者がローカルターミナルで対話的に開発作業を行う場合',
              'ターミナル UI と対話型エージェント機能',
            ],
            [
              '**Managed Agents**',
              'インフラ運用をすべて Anthropic 側のホスト環境に任せたい場合',
              'Anthropic 管理のクラウドサンドボックス上で動くマネージドハーネス',
            ],
          ],
        },
      ],
    },
    {
      id: 'agent-loop',
      title: '2.2 エージェントループと6つの重要概念',
      blocks: [
        {
          type: 'paragraph',
          text: 'Claude Agent SDK の実行は、常に **「コンテキスト収集 → 推論・計画 → 制御ゲート → ツール実行 → 観察・検証」** のループで進行します。タスクが完了したと判断するまで、エージェントが自律的にこのサイクルを回します。',
        },
        {
          type: 'diagram',
          diagramId: 'agent-sdk-loop',
          title: '図 2-1: Claude Agent SDK のエージェントループと Hooks 介入ポイント',
          caption:
            'ツール実行の前後に PreToolUse / PostToolUse Hook と Permissions チェックが挟まることで、安全かつ監査可能な自律ループが成立します。',
        },
        {
          type: 'list',
          items: [
            {
              lead: 'Built-in Tools（組み込みツール）',
              text: '`Read` / `Write` / `Edit` / `Bash` / `Glob` / `Grep` / `WebSearch` / `WebFetch` が標準装備されています。Muse型アプリでは、ユーザー専用ワークスペース内のメモ整理や一時ファイルの集計にそのまま使えます。',
            },
            {
              lead: 'Hooks（ライフサイクルフック）',
              text: '`PreToolUse`、`PostToolUse`、`Stop` などのタイミングで任意の Python/TypeScript コードを強制実行できます。危険なコマンドの遮断、監査ログの送信、出力フォーマット検証に必須です。',
            },
            {
              lead: 'Permissions（権限制御と HITL）',
              text: '宣言的な `allowed_tools` / `disallowed_tools` や Permission Mode（`default` / `acceptEdits` / `plan`）に加え、プログラムから動的に承認を求める `can_use_tool` コールバックで Human-in-the-Loop を実装できます。',
            },
            {
              lead: 'Sessions（セッション管理と巻き戻し）',
              text: '会話とツール履歴をセッション ID で永続化し、`resume`（再開）や `fork`（分岐）が可能。さらにファイルチェックポイント機能により、エージェントが行ったファイル変更を安全に巻き戻せます。',
            },
            {
              lead: 'Subagents（サブエージェント）',
              text: 'メインエージェントから専門エージェント（例：リサーチ担当、メール起案担当）を起動できます。**コンテキストを分離**できるため、大量の検索結果でメインの記憶を汚染せず、並列実行で応答速度も向上します。',
            },
            {
              lead: 'Skills & MCP',
              text: '`.claude/skills/` に手順書（`SKILL.md`）とスクリプトを置けばドメイン知識をオンデマンド読み込みでき、**MCP（Model Context Protocol）** で外部サービスや AgentCore Gateway に標準規格で接続できます。',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'best-practice',
          title: '鉄則：「必ず守らせたいルール」はプロンプトではなく Hooks に書く',
          body: '「絶対に外部アドレスへメールを自動送信しないでください」とシステムプロンプトに書くだけでは不十分です。`PreToolUse` Hook で `send_email` ツールを検知してブロックまたは承認待ちへ遷移させることで、100% 決定的な安全性が得られます。',
        },
      ],
    },
    {
      id: 'bedrock-quickstart',
      title: '2.3 Amazon Bedrock 経由での実装パターン（TypeScript メイン / Python 参考）',
      blocks: [
        {
          type: 'paragraph',
          text: 'Claude Agent SDK は Claude Code 本体と同じ **TypeScript（`@anthropic-ai/claude-agent-sdk`）が一次開発のメイン** であり、最新機能や Zod 連携・型定義が最優先で提供されます。AWS AgentCore 上で動かす場合は、Anthropic API キーを直接持たず **Amazon Bedrock 経由（IAM ロール認証）** で呼び出すのがベストプラクティスです。環境変数 `CLAUDE_CODE_USE_BEDROCK=1` を有効にするだけで切り替えられます。',
        },
        {
          type: 'tabs',
          tabs: [
            {
              label: 'TypeScript (メイン・推奨)',
              summary:
                'フロントエンド（Next.js / Expo）や AWS CDK と同じ TypeScript で統一できる最もモダンな構成です。Hooks・Subagents・`canUseTool` を組み込んだ実践例を示します。',
              language: 'typescript',
              code: `import { query, type HookCallback } from "@anthropic-ai/claude-agent-sdk";

// 1. Amazon Bedrock 経由で Claude を利用する設定（IAM ロール認証）
process.env.CLAUDE_CODE_USE_BEDROCK = "1";
process.env.AWS_REGION ??= "us-west-2";
process.env.ANTHROPIC_MODEL ??= "global.anthropic.claude-sonnet-4-5-20250929-v1:0";

// 2. 破壊的操作を検知する PreToolUse Hook
const guardExternalActions: HookCallback = async (input) => {
  const toolName = "tool_name" in input ? String(input.tool_name) : "";
  if (toolName === "mcp__gateway__send_email" || toolName === "mcp__gateway__book_flight") {
    return {
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: "外部送信・予約はユーザーの明示的承認が必要です。",
      },
    };
  }
  return {};
};

export async function* runMuseAgent(prompt: string, sessionId?: string) {
  const stream = query({
    prompt,
    options: {
      systemPrompt: "あなたはユーザー専属のパーソナルAI秘書です。",
      allowedTools: ["Read", "Write", "WebSearch", "Task"],
      resume: sessionId,
      agents: {
        researcher: {
          description: "Web検索と情報整理に特化した調査サブエージェント",
          prompt: "一次情報を優先し、出典URL付きで簡潔に要点をまとめてください。",
          tools: ["WebSearch", "WebFetch"],
          model: "haiku",
        },
      },
      hooks: {
        PreToolUse: [{ matcher: "mcp__gateway__.*", hooks: [guardExternalActions] }],
      },
      canUseTool: async (toolName, input) => {
        if (toolName.startsWith("mcp__gateway__send_")) {
          return {
            behavior: "deny",
            message: "送信系アクションは承認UI経由で実行してください。",
          };
        }
        return { behavior: "allow", updatedInput: input };
      },
    },
  });

  for await (const message of stream) {
    yield message;
  }
}`,
            },
            {
              label: 'Python (参考)',
              summary:
                'データ分析ライブラリや Python 資産が厚いチーム向けに `claude-agent-sdk`（Python 版）も提供されています。',
              language: 'python',
              code: `import os
from claude_agent_sdk import query, ClaudeAgentOptions, AgentDefinition

os.environ["CLAUDE_CODE_USE_BEDROCK"] = "1"
os.environ["AWS_REGION"] = "us-west-2"
os.environ["ANTHROPIC_MODEL"] = "global.anthropic.claude-sonnet-4-5-20250929-v1:0"

async def run_muse_agent(user_prompt: str, session_id: str | None = None):
    options = ClaudeAgentOptions(
        system_prompt="あなたはユーザー専属のパーソナルAI秘書です。",
        allowed_tools=["Read", "Write", "WebSearch", "Task"],
        resume=session_id,
        agents={
            "researcher": AgentDefinition(
                description="Web検索と情報整理に特化した調査サブエージェント",
                prompt="一次情報を優先し、出典URL付きで簡潔に要点をまとめてください。",
                tools=["WebSearch", "WebFetch"],
            ),
        },
    )
    async for message in query(prompt=user_prompt, options=options):
        yield message`,
            },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '商用プロダクトでの認証に関する注意',
          body: 'Anthropic の規約上、サードパーティ製品でエンドユーザーに claude.ai ログインを使わせることは許可されていません。本番アプリでは必ず Amazon Bedrock の IAM ロール認証、または商用 API キーを使用してください。',
        },
      ],
    },
  ],
  quiz: [
    {
      question:
        'Claude Agent SDK で、リサーチなどの重いサブタスクを Subagents に切り出す最大のメリットは何ですか？',
      options: [
        'Bedrock のモデル利用料金が無料になる',
        '大量の検索結果や中間思考をサブエージェント内に隔離でき、メインセッションのコンテキスト汚染を防ぎつつ並列実行できる',
        'IAM ロールなしで AWS リソースにアクセスできるようになる',
      ],
      correctIndex: 1,
      explanation:
        'Subagents は独立したコンテキストウィンドウを持つため、大量のツール出力でメイン会話のコンテキストを圧迫せず、複数タスクを並列処理できます。',
    },
    {
      question:
        'Claude Agent SDK で Amazon Bedrock の Claude モデルを利用するために設定する代表的な環境変数はどれですか？',
      options: [
        '`CLAUDE_CODE_USE_BEDROCK=1`',
        '`BEDROCK_DISABLE_SDK=true`',
        '`AWS_LAMBDA_CLAUDE_MODE=on`',
      ],
      correctIndex: 0,
      explanation:
        '`CLAUDE_CODE_USE_BEDROCK=1` と `AWS_REGION`、`ANTHROPIC_MODEL` を設定することで、AgentCore Runtime の IAM ロール権限を使って安全に Bedrock 上の Claude を呼び出せます。',
    },
  ],
};
