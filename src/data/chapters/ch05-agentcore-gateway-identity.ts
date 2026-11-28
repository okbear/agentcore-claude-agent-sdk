import type { Chapter } from '../../types/book';

export const ch05AgentcoreGatewayIdentity: Chapter = {
  id: '05-agentcore-gateway-identity',
  number: '05',
  part: 'Part 2 · AWS AgentCore コア基盤',
  title: 'AgentCore Gateway & Identity — 外部アプリ連携と認証の統一設計',
  subtitle:
    'Muse型アプリの価値は「メール・カレンダー・Slack・Notion・自社APIを横断して仕事を完結できること」にあります。N×M の統合地獄と OAuth 認証管理を一挙に解決する Gateway と Identity の設計を解説します。',
  readingMinutes: 9,
  tags: ['AgentCore Gateway', 'MCP', 'AgentCore Identity', 'OAuth 3LO', 'Tool Search'],
  keyTakeaways: [
    'OpenAPI / Lambda / 既存 MCP サーバーを単一の MCP エンドポイントへ束ねる Gateway の仕組みを理解する',
    'ツール数が数十〜数百に増えてもコンテキストを圧迫しない Semantic Tool Search を活用する',
    'AgentCore Identity の Inbound JWT と Outbound OAuth 2.0 3LO（Token Vault / Consent Portal）の認証フローを設計できる',
  ],
  sections: [
    {
      id: 'gateway-unification',
      title: '5.1 外部アプリ連携の「N×M 統合地獄」を Gateway で解消する',
      blocks: [
        {
          type: 'paragraph',
          text: 'MuseのようなパーソナルAIアプリは、Googleカレンダー、Gmail、Slack、Notion、GitHub、予約サイト API、社内 Lambda 関数など、多数の外部サービスと連携します。これらをエージェントコードの中に直接書き込むと、認証処理・リトライ・レート制限・スキーマ変換が散乱し、ツールが増えるたびに保守不能になります。',
        },
        {
          type: 'paragraph',
          text: '**Amazon Bedrock AgentCore Gateway** は、あらゆるバックエンド（**OpenAPI スキーマ、Smithy モデル、AWS Lambda 関数、API Gateway ステージ、既存の外部 MCP サーバー**）を標準化された **MCP（Model Context Protocol）ツール**へ自動変換し、単一のセキュアなエンドポイントとして公開するマネージドゲートウェイです。',
        },
        {
          type: 'diagram',
          diagramId: 'gateway-identity-flow',
          title: '図 5-1: AgentCore Gateway × Identity × Policy の統合フロー',
          caption:
            'Claude Agent SDK は Gateway の統一 MCP エンドポイントにだけ接続すればよく、認証検証・ポリシー判定・OAuth トークン交換はすべて Gateway 層で完結します。',
        },
      ],
    },
    {
      id: 'semantic-tool-search',
      title: '5.2 大規模ツール時代の切り札：Semantic Tool Search',
      blocks: [
        {
          type: 'paragraph',
          text: '外部アプリを 10 個連携すると、ツール定義の合計はあっという間に 100〜300 個を超えます。すべてのツール定義を毎回 Claude のプロンプトに渡すと、**入力トークンが数万トークン消費されるだけでなく、ツール選択の精度も著しく低下**します。',
        },
        {
          type: 'callout',
          variant: 'best-practice',
          title: 'Gateway 内蔵のセマンティックツール検索を使う',
          body: 'AgentCore Gateway には `x_amz_bedrock_agentcore_search` のような組み込みの **Semantic Tool Search** 機能があります。エージェントは最初にタスクの意図（例：「明日の午後に会議を予約したい」）で Gateway を検索し、上位の関連ツール（例：`google_calendar__list_events`, `google_calendar__create_event`）だけを動的に取得して呼び出します。これによりツール数が数百に増えても精度とコストを両立できます。',
        },
      ],
    },
    {
      id: 'identity-oauth',
      title: '5.3 AgentCore Identity：Inbound 認証と Outbound OAuth 3LO',
      blocks: [
        {
          type: 'paragraph',
          text: 'パーソナルAIエージェントで最も繊細なのが「誰の権限で外部アプリを叩くか」です。**AgentCore Identity** は、エージェントに対する認証（Inbound）と、エージェントから外部サービスへの代理認証（Outbound）を分離して管理します。',
        },
        {
          type: 'list',
          items: [
            {
              lead: 'Inbound Auth（誰がエージェントを呼んでいるか）',
              text: 'Amazon Cognito、Okta、Auth0、Microsoft Entra ID などの既存 IdP が発行した **JWT トークン**を Gateway / Runtime の入口で検証し、ユーザー本人（`sub` クレーム等）を特定します。',
            },
            {
              lead: 'Outbound Auth（外部サービスへの代理アクセス）',
              text: 'Google / Microsoft / Slack / Notion / GitHub / Salesforce などの OAuth プロバイダーに対して **OAuth 2.0 3-Legged OAuth (3LO)** または **On-Behalf-Of (OBO) トークン交換**を実行します。アクセストークンとリフレッシュトークンは KMS 暗号化された **Token Vault** に安全に保管され、エージェントのコードや LLM のコンテキストには一切露出しません。',
            },
            {
              lead: 'Consent Portal（ユーザー同意フロー）',
              text: 'ユーザーがまだ Google カレンダー連携を許可していない場合、AgentCore Identity は自動で **認可 URL（セッションバインド済み）** を生成します。アプリ側でその同意画面を表示し、ユーザーが許可すると即座に元のエージェントタスクを再開できます。',
            },
          ],
        },
      ],
    },
    {
      id: 'sdk-gateway-code',
      title: '5.4 Claude Agent SDK から AgentCore Gateway に接続する',
      blocks: [
        {
          type: 'paragraph',
          text: 'AgentCore Gateway は標準の Streamable HTTP MCP サーバーとして振る舞うため、Claude Agent SDK の `mcp_servers` オプションに URL とユーザーの認証ヘッダーを渡すだけで接続できます。',
        },
        {
          type: 'code',
          language: 'python',
          filename: 'agent/gateway_client.py',
          caption: 'Claude Agent SDK から AgentCore Gateway (MCP) へ接続する設定例',
          code: `from claude_agent_sdk import query, ClaudeAgentOptions

GATEWAY_MCP_URL = "https://muse-gateway-abc123.gateway.bedrock-agentcore.us-west-2.amazonaws.com/mcp"

async def run_with_gateway(user_prompt: str, user_jwt_token: str):
    options = ClaudeAgentOptions(
        system_prompt=(
            "あなたはパーソナルAI秘書です。外部アプリ操作が必要な場合は、"
            "まず Gateway のツール検索で適切なツールを見つけてから実行してください。"
        ),
        mcp_servers={
            "agentcore_gateway": {
                "type": "http",
                "url": GATEWAY_MCP_URL,
                "headers": {
                    # Inbound JWT を渡すことで Gateway がユーザー本人を識別し、
                    # Policy 評価および Token Vault からの OAuth トークン取得を行う
                    "Authorization": f"Bearer {user_jwt_token}",
                },
            }
        },
        allowed_tools=[
            "Read",
            "Write",
            "mcp__agentcore_gateway__*",
        ],
    )

    async for message in query(prompt=user_prompt, options=options):
        yield message`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Gateway Interceptors とレート制限・WAF',
          body: 'AgentCore Gateway は **Gateway Interceptors**（リクエスト/レスポンスのカスタム変換・検証）、ディメンション別の **Rate Limits**、**AWS WAF 統合**、さらに推論ターゲット向けの **Model Routing & Fallback** にも対応しています。アプリ側で重複実装せず、Gateway 層へ集約するのが運用の近道です。',
        },
      ],
    },
  ],
  quiz: [
    {
      question:
        'AgentCore Identity の Token Vault を利用する最大のセキュリティ上の利点は何ですか？',
      options: [
        '外部サービスの OAuth トークンを KMS 暗号化して保管し、LLM のプロンプトやエージェントの実行メモリに生の認証情報を露出させずに代理実行できること',
        '全ユーザーで 1 つの管理者パスワードを共有できること',
        'OAuth の同意画面をスキップして勝手に他人のメールを読めること',
      ],
      correctIndex: 0,
      explanation:
        'Token Vault と OAuth 3LO / OBO により、ユーザー本人の同意に基づいた最小権限トークンを安全に管理でき、プロンプトインジェクションによるトークン漏洩リスクを断てます。',
    },
  ],
};
