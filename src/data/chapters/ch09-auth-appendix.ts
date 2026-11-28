import type { Chapter } from '../../types/book';

export const ch09AuthAppendix: Chapter = {
  id: 'appendix-auth-protocols',
  number: '付録',
  part: 'Appendix · 認証・認可の基礎補講',
  title: '認証・認可の実践ガイド — OAuth 2.0 / OIDC / SAML / SigV4 とトークン管理',
  subtitle:
    'AgentCore のドキュメントで頻出する OAuth 2.0、OIDC、JWT、SAML、AWS SigV4 に加え、Google Drive 連携のトークン管理、PKCE・JWKS・STS/Confused Deputy・Webhook 署名・Passkeys までを Muse型アプリの文脈で整理します。',
  readingMinutes: 12,
  tags: ['OAuth 2.0 / PKCE', 'OIDC / JWT / JWKS', 'SAML 2.0', 'AWS SigV4 / STS', 'Token Vault'],
  keyTakeaways: [
    '「認証（誰かを確認）」と「認可（何をしてよいか許可）」の違いを明確に区別できる',
    'OAuth 2.0・OIDC・SAML 2.0・AWS SigV4 のそれぞれの役割と HTTP リクエスト上の見え方を理解する',
    'Muse型アプリ（AgentCore）のどの通信経路でどの認証方式が使われるかを一目で説明できる',
  ],
  sections: [
    {
      id: 'authn-vs-authz',
      title: 'A.1 まず最初に：「認証（AuthN）」と「認可（AuthZ）」の違い',
      blocks: [
        {
          type: 'paragraph',
          text: '認証まわりの用語が混乱しやすい最大の理由は、**認証（Authentication）**と**認可（Authorization）**をひとまとめに考えてしまうことです。ホテルに例えると一瞬で整理できます。',
        },
        {
          type: 'list',
          items: [
            {
              lead: '認証（Authentication / AuthN）＝「あなたは誰？」の確認',
              text: 'ホテルのフロントで**パスポートや運転免許証を見せる**行為。ログインして「この人は確かに山田太郎さん本人だ」と証明することです。担当する主なプロトコルは **OIDC** や **SAML 2.0** です。',
            },
            {
              lead: '認可（Authorization / AuthZ）＝「何をしていい？」の許可',
              text: 'フロントから渡される**「502号室と大浴場だけ開くカードキー」**のこと。パスワード（身元）を渡さずに、限定された権限だけを委譲します。担当する主なプロトコルは **OAuth 2.0** です。',
            },
          ],
        },
        {
          type: 'diagram',
          diagramId: 'auth-protocols-map',
          title: '図 A-1: Muse型アプリ（AgentCore）のどこでどの認証が使われているか',
          caption:
            '1つのアプリの中でも「人のログイン（OIDC/SAML）」「外部SaaSの代理操作（OAuth 2.0）」「AWS内部呼び出し（SigV4）」と適材適所でプロトコルが分かれます。',
        },
      ],
    },
    {
      id: 'oauth2-explained',
      title: 'A.2 OAuth 2.0 — パスワードを渡さずに代理アクセスを許可する',
      blocks: [
        {
          type: 'paragraph',
          text: '**OAuth 2.0** は「認可（Authorization）」のための標準規格です。Muse型アプリがユーザーの Google カレンダーを読み書きしたいとき、ユーザーから Google のパスワードを預かるわけにはいきません。そこで「Google の同意画面で『カレンダー閲覧だけ許可する』と押してもらい、代わりに期限付きの **Access Token（合鍵）** を受け取る」仕組みが OAuth 2.0 です。',
        },
        {
          type: 'list',
          items: [
            {
              lead: '3LO（3-Legged OAuth / Authorization Code Flow）',
              text: '「ユーザー」「アプリ（AgentCore）」「外部サービス（Google等）」の3者が関わる王道フロー。ユーザーがブラウザの同意画面で許可すると認可コードが返り、バックエンドがそれを **Access Token** と **Refresh Token** に交換します。スマホや SPA では横取り防止のため **PKCE** を併用するのが必須です。',
            },
            {
              lead: '2LO（Client Credentials Flow）',
              text: '人間のユーザーを介さず、「サーバー（エージェント）対 サーバー（API）」で直接トークンを取得する方式。社内バッチ処理やシステム間連携で使います。',
            },
            {
              lead: 'Access Token と Refresh Token',
              text: 'Access Token は API 呼び出しに使う短命の鍵（通常1時間程度）。期限が切れたら、長命の Refresh Token を使って裏側で新しい Access Token を再発行します。**AgentCore Identity の Token Vault** はこの保管と自動更新を代行してくれます。',
            },
            {
              lead: 'On-Behalf-Of（OBO / Token Exchange）',
              text: 'ユーザーがアプリに提示したトークンを、バックエンドが「このユーザーの代理として別APIを呼ぶための専用トークン」へ安全に変換するパターン。AgentCore Identity が公式サポートしています。',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '重要：OAuth 2.0 自体は「ログイン（本人確認）」の規格ではない',
          body: 'OAuth 2.0 で手に入る Access Token は「カレンダーを読む権限がある」ことは示しますが、「今ログインしているユーザーの名前やメールアドレスは何か」を標準形式で返す仕様がありませんでした。それを補うために生まれたのが次の **OIDC** です。',
        },
      ],
    },
    {
      id: 'oidc-and-jwt',
      title: 'A.3 OIDC（OpenID Connect）と JWT — モダン認証の標準',
      blocks: [
        {
          type: 'paragraph',
          text: '**OIDC（OpenID Connect）** は、OAuth 2.0 の仕組みの上に「本人確認（認証）」のレイヤーを薄く載せたプロトコルです。「Google でログイン」「Amazon Cognito でログイン」の裏側はほぼすべて OIDC です。',
        },
        {
          type: 'paragraph',
          text: 'OAuth 2.0 のリクエストに `scope=openid` を追加するだけで、Access Token に加えて **ID Token** が返ってきます。この ID Token のデータ形式が **JWT（JSON Web Token）** です。',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'JWT（ジョット）の正体は「改ざん検知できる署名付きJSON」',
          body: 'JWT は `ヘッダー.ペイロード.署名` の3つをドット（`.`）で繋いだ文字列です。ペイロードには `sub`（ユーザーID）、`email`、`exp`（有効期限）などが入っています。**注意：ペイロードは Base64 エンコードされているだけで暗号化ではない**ため、誰でも中身を読めます。しかし末尾に IdP の秘密鍵で作られた**デジタル署名**が付いているため、受け取った側（AgentCore Gateway や Runtime）は公開鍵（JWKS）で「改ざんされていない本物だ」と即座に検証できます。',
        },
      ],
    },
    {
      id: 'saml-explained',
      title: 'A.4 SAML 2.0 — 企業の社内 SSO で今も現役のベテラン規格',
      blocks: [
        {
          type: 'paragraph',
          text: '**SAML 2.0（Security Assertion Markup Language）** は、2005年頃からエンタープライズ企業の **SSO（シングルサインオン）** を支えてきた認証プロトコルです。大企業の社内アプリに Okta や Microsoft Entra ID（旧 Azure AD）でログインするとき、裏側では SAML が動いていることが非常に多いです。',
        },
        {
          type: 'paragraph',
          text: 'OIDC が「JSON（JWT）＋ REST API ベースでスマホやモダン Web に最適」なのに対し、SAML 2.0 は **「XML ベース（SAML アサーション）＋ ブラウザのフォームリダイレクト中心」** という特徴があります。そのためモバイルアプリや API バックエンドから直接 SAML を扱うのは大変です。',
        },
        {
          type: 'callout',
          variant: 'best-practice',
          title: '実践パターン：SAML は Cognito / Auth0 で吸収し、裏側は OIDC（JWT）に統一する',
          body: '法人向け Muse型アプリで「顧客企業の SAML SSO に対応したい」場合でも、AgentCore 側で直接 XML を解析する必要はありません。**Amazon Cognito や Auth0 / Okta をフェデレーション層に挟み**、企業 IdP とは SAML 2.0 で接続しつつ、アプリや AgentCore へは統一された **OIDC JWT** を発行させるのが定番設計です。',
        },
      ],
    },
    {
      id: 'aws-sigv4',
      title: 'A.5 AWS SigV4（Signature Version 4）— AWS API のリクエスト署名',
      blocks: [
        {
          type: 'paragraph',
          text: 'AWS のドキュメントでよく見かける **SigV4（AWS Signature Version 4）** は、**「AWS の API（Bedrock、AgentCore Memory、S3、DynamoDB 等）を呼ぶときに、リクエストごとに電子署名を付ける仕組み」**です。',
        },
        {
          type: 'paragraph',
          text: '通常の API キー方式だと、リクエストヘッダーに「秘密の API キーそのもの」を毎回載せて送ります。もし通信経路やログからキーが漏れたら即アウトです。一方 SigV4 では、**秘密鍵（Secret Access Key）自体はネットワーク上に一切送信しません**。代わりに以下の手順で「そのリクエスト専用の署名」を計算して送ります。',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              lead: 'リクエスト内容を正規化',
              text: 'HTTP メソッド・URL パス・クエリ・ヘッダー・ボディの SHA-256 ハッシュ・現在時刻（秒単位）を決められた形式で 1 つの文字列にまとめます。',
            },
            {
              lead: 'HMAC-SHA256 で署名を生成',
              text: '手元の Secret Access Key（＋日付・リージョン・サービス名から派生させた署名鍵）を使ってハッシュ署名（Signature）を計算し、`Authorization: AWS4-HMAC-SHA256 ...` ヘッダーに載せて送信します。',
            },
            {
              lead: 'AWS 側で同じ計算をして照合',
              text: 'AWS 側も同じ計算を行い、署名が一致し、かつ時刻ズレが許容範囲（通常±5分以内）ならリクエストを許可します。これにより**リプレイ攻撃（過去リクエストの再送）やリクエスト改ざんも同時に防げます**。',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '開発者が SigV4 を手書きすることはほぼない！',
          body: '仕組みを知っておくことは重要ですが、実装上は `boto3` や `bedrock-agentcore` SDK が自動で SigV4 署名を計算してくれます。さらに AgentCore Runtime 上では **IAM ロール** から **STS（Security Token Service）** 経由で数時間ごとに自動ローテーションされる一時クレデンシャルが配布されるため、固定のアクセスキーを発行する必要すらありません。',
        },
      ],
    },
    {
      id: 'protocol-comparison',
      title: 'A.6 4大プロトコル比較早見表と実際のヘッダー例',
      blocks: [
        {
          type: 'table',
          caption: 'OAuth 2.0 / OIDC / SAML 2.0 / AWS SigV4 の一発比較',
          headers: ['プロトコル', '主な目的', 'データ形式', 'AgentCore / Muse型での出番'],
          rows: [
            [
              '**OAuth 2.0**',
              '認可（外部APIの代理アクセス許可）',
              'Access Token / Refresh Token',
              'AgentCore Identity が Google / Slack / Notion 等を代理操作する時（Outbound Auth）',
            ],
            [
              '**OIDC**',
              '認証（ユーザーの本人確認・ログイン）',
              'JWT（JSON + 署名）',
              'アプリへのログイン、AgentCore Runtime / Gateway への Inbound JWT 認証',
            ],
            [
              '**SAML 2.0**',
              '企業向け SSO（認証）',
              'XML（SAML Assertion）',
              '法人顧客の Okta / Entra ID を Cognito 経由で連携する時',
            ],
            [
              '**AWS SigV4**',
              'AWS API 呼び出しの認証・改ざん防止',
              'HMAC-SHA256 リクエスト署名',
              'Runtime から Bedrock (Claude)・AgentCore Memory・S3・DynamoDB を呼ぶ時',
            ],
          ],
        },
        {
          type: 'tabs',
          tabs: [
            {
              label: 'OIDC / OAuth (Bearer JWT)',
              summary:
                'アプリから AgentCore Gateway へ送る Inbound JWT や、外部 SaaS へ送る OAuth Access Token は `Bearer` ヘッダーで渡されます。',
              language: 'http',
              code: `POST /mcp HTTP/1.1
Host: muse-gateway-abc123.gateway.bedrock-agentcore.us-west-2.amazonaws.com
Authorization: Bearer eyJhbGciOiJSUzI1NiIsImtpZCI6IjEifQ.eyJzdWIiOiJ1c2VyXzQyIiwiZW1haWwiOiJ0YXJvQGV4YW1wbGUuY29tIiwiZXhwIjoxNzk1ODA0ODAwfQ.SignatureHere...
Content-Type: application/json`,
            },
            {
              label: 'AWS SigV4 (AWS API)',
              summary:
                'SDK が AgentCore Memory や Bedrock を呼ぶ際、裏側で自動生成される SigV4 署名ヘッダーの例です（Secret Key 本体は含まれません）。',
              language: 'http',
              code: `POST /memories/mem-muse-prod/events HTTP/1.1
Host: bedrock-agentcore.us-west-2.amazonaws.com
X-Amz-Date: 20261128T011000Z
X-Amz-Security-Token: IQoJb3JpZ2luX2VjE... (IAMロールの一時トークン)
Authorization: AWS4-HMAC-SHA256 Credential=ASIA.../20261128/us-west-2/bedrock-agentcore/aws4_request, SignedHeaders=host;x-amz-date;x-amz-security-token, Signature=9f86d081884c7d659a2feaa0...`,
            },
            {
              label: 'SAML 2.0 (XML)',
              summary:
                '企業 IdP から Cognito へブラウザ経由で POST される SAML アサーションのイメージ（実際は Base64 エンコードされます）。',
              language: 'xml',
              code: `<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  <saml:Issuer>https://idp.corp.example.com</saml:Issuer>
  <saml:Subject>
    <saml:NameID>taro.yamada@corp.example.com</saml:NameID>
  </saml:Subject>
  <ds:Signature><!-- IdPの秘密鍵によるXML署名 --></ds:Signature>
</saml:Assertion>`,
            },
          ],
        },
      ],
    },
    {
      id: 'google-drive-case-study',
      title: 'A.7 Google Drive 連携の実践フローと Token Vault によるトークン管理',
      blocks: [
        {
          type: 'paragraph',
          text: '具体例として「ユーザー個人の Google Drive から企画書を読んで要約する」機能を Muse型アプリに実装する場合、使うべき方式は **OAuth 2.0（3LO: Authorization Code Flow）** です。アプリへのログイン自体は **OIDC** で行い、Drive へのアクセス権限だけを後からオンデマンドに **OAuth 2.0 (3LO)** で取得する二段構えがベストプラクティスです。',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              lead: '事前準備（開発者）',
              text: 'Google Cloud Console で OAuth 2.0 クライアントを作成し、**AgentCore Identity の Credential Provider（Google）** に Client ID / Client Secret と最小権限スコープ（例：`https://www.googleapis.com/auth/drive.readonly`）を登録します。',
            },
            {
              lead: '初回アクセス（未連携時）',
              text: 'ユーザーが「Drive の企画書を要約して」と依頼すると、AgentCore Identity は Token Vault に有効なトークンが無いことを検知し、**セッションに紐づいた Google 同意 URL** を返します。アプリ UI に「Google Drive を連携する」ボタンを出し、ユーザーが Google 画面で許可します。',
            },
            {
              lead: 'トークンの自動保管（Token Vault）',
              text: '同意が完了すると、AgentCore Identity が裏側で認可コードを **Access Token（約1時間有効）** と **Refresh Token（長期有効）** に交換し、**AWS KMS で暗号化して Token Vault に保管**します。アプリ側の DB にトークンを書く必要はありません。',
            },
            {
              lead: '2回目以降と自動リフレッシュ',
              text: '次回以降は Token Vault が自動で有効な Access Token を取り出して Google Drive API 呼び出しの `Authorization: Bearer ...` ヘッダーに差し込みます。1時間経って Access Token が切れても、Token Vault が Refresh Token を使って裏側で自動更新してくれます。',
            },
          ],
        },
        {
          type: 'code',
          language: 'typescript',
          filename: 'src/tools/googleDriveTool.ts',
          caption: 'AgentCore Identity (TypeScript SDK) の withAccessToken で Google Drive トークンを安全に注入する例',
          code: `import { withAccessToken } from "bedrock-agentcore/identity";

export const listRecentDriveFiles = withAccessToken(
  {
    providerName: "google-drive-oauth",
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
    authFlow: "USER_FEDERATION", // OAuth 2.0 3LO（ユーザー同意フロー）
    onAuthUrl: async (url) => {
      // 未連携時はこの同意URLをフロントエンドの承認カードへ通知する
      console.info("ユーザーに提示する同意URL:", url);
    },
  },
  async (_input: Record<string, never>, accessToken: string) => {
    /**
     * accessToken は Token Vault から実行時に自動注入される。
     * この値を LLM のプロンプトやログへ出力してはいけない。
     */
    const res = await fetch(
      "https://www.googleapis.com/drive/v3/files?pageSize=10&fields=files(id,name,modifiedTime)",
      {
        headers: { Authorization: \`Bearer \${accessToken}\` },
      }
    );
    if (!res.ok) throw new Error(\`Google Drive API error: \${res.status}\`);
    const data = (await res.json()) as { files?: Array<{ id: string; name: string }> };
    return data.files ?? [];
  }
);`,
        },
        {
          type: 'checklist',
          title: 'Google Drive 等外部トークン管理の5つの鉄則',
          items: [
            {
              label: 'LLM にトークンを絶対に見せない',
              detail: 'Access Token や Refresh Token をツールの返り値・プロンプト・ログに含めない。Gateway または `withAccessToken` 内で HTTP ヘッダーにだけ直接注入する。',
            },
            {
              label: '最小権限スコープから始める',
              detail: 'いきなり全権限（`drive`）を求めず、閲覧だけなら `drive.readonly`、アプリ作成ファイル限定なら `drive.file` に絞る。',
            },
            {
              label: '自前 DB に平文保存しない',
              detail: '暗号化・鍵ローテーション・自動リフレッシュを自前実装すると事故の元。**AgentCore Identity Token Vault（KMS 暗号化）** へ委譲する。',
            },
            {
              label: '失効（`invalid_grant`）時の再連携導線を用意する',
              detail: 'ユーザーが Google 側で連携解除したりパスワード変更をすると Refresh Token は失効する。失効を検知したらエラーで落とさず、再度同意 URL を提示する UX にする。',
            },
            {
              label: 'Google の OAuth アプリ審査を早めに見積もる',
              detail: '`drive.readonly` 等の制限付きスコープを一般公開アプリで使う場合、Google のセキュリティ審査（CASA 等）が必要になる。まずは `drive.file` やテストユーザー枠で MVP を検証するのが現実的。',
            },
          ],
        },
      ],
    },
    {
      id: 'extra-auth-mechanisms',
      title: 'A.8 PKCE / JWKS / STS・Confused Deputy / Private Key JWT / Webhook 署名 / Passkeys',
      blocks: [
        {
          type: 'paragraph',
          text: 'OAuth 2.0 / OIDC / SAML / SigV4 に加えて、AWS AgentCore や Muse型アプリを本番運用するときにドキュメントや実装で頻出する 6 つの仕組みを整理します。',
        },
        {
          type: 'list',
          items: [
            {
              lead: '1. PKCE（ピクシー: Proof Key for Code Exchange）',
              text: 'スマホアプリや SPA で **OAuth 2.0 (3LO)** を使う際の必須の横取り対策です。認可リクエスト時にランダムな合言葉（`code_verifier`）のハッシュ値を先に送り、トークン交換時に元の合言葉を見せることで「途中で認可コードを盗んだ偽アプリ」を確実に弾きます。',
            },
            {
              lead: '2. JWKS（JSON Web Key Set）',
              text: 'AgentCore Gateway や Runtime が、受け取った **JWT の署名をローカルで高速検証するための公開鍵リスト**（例：`https://cognito-idp.../jwks.json`）。リクエストのたびに IdP へ問い合わせずに済むため、低遅延かつ安全に本人確認できます。',
            },
            {
              lead: '3. AWS STS（一時クレデンシャル）と Confused Deputy 対策',
              text: 'AWS 上では固定アクセスキーを使わず、IAM ロール経由で **STS** から数時間限定の鍵を自動発行します。さらに AgentCore のようなマネージドサービスに権限を委譲する際は、他人のアカウントからの呼び出しに悪用されないよう、信頼ポリシーに `aws:SourceAccount` / `aws:SourceArn` を指定する **Confused Deputy（混乱した代理人）対策** が必須です。',
            },
            {
              lead: '4. Private Key JWT / mTLS（相互 TLS）',
              text: '従来の OAuth では固定文字列の `Client Secret` を送りますが、より高セキュリティな環境では秘密鍵で署名した短命 JWT を送る **Private Key JWT**（AgentCore Identity も対応）や、クライアント側にも電子証明書を持たせる **mTLS** を使います。',
            },
            {
              lead: '5. Webhook 署名検証（HMAC）',
              text: '「Slack でメンションされたら AI が自動で返信案を作る」といったイベント駆動（プロアクティブ提案）では、外部サービスから自社 API へ **Webhook** が届きます。偽リクエストによる誤動作を防ぐため、共有シークレットで計算した **HMAC 署名ヘッダーの検証** とタイムスタンプ確認を必ず行います。',
            },
            {
              lead: '6. Passkeys（WebAuthn / FIDO2）',
              text: 'Muse のような個人向けアプリでは、パスワードの代わりに Face ID / Touch ID でログインする **Passkeys** が標準になりつつあります。Amazon Cognito もネイティブ対応しており、ログイン後は通常の **OIDC JWT** が発行されるため AgentCore 側とそのまま連携できます。',
            },
          ],
        },
        {
          type: 'code',
          language: 'json',
          filename: 'iam/agentcore_trust_policy.json',
          caption: 'Confused Deputy 対策（aws:SourceAccount / aws:SourceArn）を入れた IAM ロール信頼ポリシー例',
          code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "bedrock-agentcore.amazonaws.com" },
      "Action": "sts:AssumeRole",
      "Condition": {
        "StringEquals": {
          "aws:SourceAccount": "123456789012"
        },
        "ArnLike": {
          "aws:SourceArn": "arn:aws:bedrock-agentcore:us-west-2:123456789012:*"
        }
      }
    }
  ]
}`,
        },
        {
          type: 'callout',
          variant: 'best-practice',
          title: 'まとめ：迷ったら「誰が・誰に・何のために」で切り分ける',
          body: '① **人間 → アプリ** のログインは `Passkeys + OIDC (JWT / JWKS)`（法人SSOなら `SAML` を Cognito で吸収）、② **AI → 外部アプリ** の代理操作は `OAuth 2.0 3LO + PKCE`（トークン保管は `Token Vault`）、③ **AI → AWS内部** は `IAMロール (STS + Confused Deputy対策) + SigV4`、④ **外部アプリ → 自社API** の通知受信は `Webhook HMAC署名検証`――この4分類だけ頭に入れておけば、ほとんどの認証設計で迷わなくなります。',
        },
      ],
    },
  ],
  quiz: [
    {
      question:
        '「ユーザーがログインしている本人確認（認証）」と「Google カレンダーを代理操作する権限の委譲（認可）」に対応するプロトコルの組み合わせとして正しいものはどれですか？',
      options: [
        '本人確認 = OAuth 2.0、代理アクセス認可 = SigV4',
        '本人確認 = OIDC（または SAML 2.0）、代理アクセス認可 = OAuth 2.0',
        'どちらも SAML 2.0 のみで行う',
      ],
      correctIndex: 1,
      explanation:
        '本人確認（認証）は OIDC や SAML 2.0、外部サービスの代理アクセス許可（認可）は OAuth 2.0 が担当します。',
    },
    {
      question:
        'AWS SigV4 が通常の固定 API キー方式より安全とされる大きな理由はどれですか？',
      options: [
        '秘密鍵（Secret Access Key）自体を通信に乗せず、リクエスト内容と時刻から毎回計算した HMAC 署名を送るため、盗聴や改ざん・リプレイ攻撃に強いから',
        'HTTP ヘッダーを使わず URL の末尾にパスワードを平文で付けるから',
        '署名計算が不要なので処理が速いから',
      ],
      correctIndex: 0,
      explanation:
        'SigV4 は秘密鍵をネットワーク上に流さず、リクエスト単位の署名とタイムスタンプ検証を行ううえ、IAM ロールの一時クレデンシャルと組み合わせることで漏洩リスクを極小化します。',
    },
    {
      question:
        'JWT（ID Token）のペイロード（`sub` や `email` 等）の扱いとして正しい認識はどれですか？',
      options: [
        '強力に暗号化されているため、秘密のパスワードを入れても他人には絶対に見えない',
        'Base64 エンコードされているだけで誰でもデコードして読めるため、機密情報は入れない。安全性は「署名による改ざん検知」で担保される',
        'XML 形式で書かれているためブラウザでは扱えない',
      ],
      correctIndex: 1,
      explanation:
        '標準の JWT（JWS）は「署名（改ざん防止）」であり「暗号化（秘匿）」ではありません。そのためパスワード等の秘密情報はペイロードに含めないのが鉄則です。',
    },
  ],
};
