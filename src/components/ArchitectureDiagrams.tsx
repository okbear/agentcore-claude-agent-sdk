import React from 'react';
import type { DiagramId } from '../types/book';

interface Props {
  diagramId: DiagramId;
}

export const ArchitectureDiagram: React.FC<Props> = ({ diagramId }) => {
  switch (diagramId) {
    case 'muse-architecture':
      return (
        <svg viewBox="0 0 720 340" role="img" aria-label="Muse型パーソナルAIエージェントの全体アーキテクチャ">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Client Layer */}
          <rect x="16" y="18" width="146" height="304" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="89" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">クライアント層</text>
          <rect x="30" y="60" width="118" height="50" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="89" y="82" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">iOS / Web アプリ</text>
          <text x="89" y="99" textAnchor="middle" fontSize="10" fill="var(--text-muted)">チャット・承認UI</text>

          <rect x="30" y="124" width="118" height="50" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="89" y="146" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">Push通知 / 提案</text>
          <text x="89" y="163" textAnchor="middle" fontSize="10" fill="var(--text-muted)">非同期完了・先回り</text>

          <rect x="30" y="188" width="118" height="50" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="89" y="210" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">認証 (Cognito)</text>
          <text x="89" y="227" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Inbound JWT</text>

          {/* AgentCore Runtime */}
          <rect x="196" y="18" width="268" height="214" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="330" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent-text)">Amazon Bedrock AgentCore Runtime</text>
          <text x="330" y="58" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Firecracker microVM（ユーザー・セッション単位で完全隔離）</text>

          <rect x="214" y="72" width="232" height="142" rx="8" fill="var(--bg-surface)" stroke="var(--accent)" strokeDasharray="4 3" />
          <text x="330" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">Claude Agent SDK (Agent Loop)</text>

          <rect x="226" y="106" width="98" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <text x="275" y="124" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-primary)">Built-in Tools</text>
          <text x="275" y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Files / Bash / Skills</text>

          <rect x="336" y="106" width="98" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <text x="385" y="124" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-primary)">Subagents</text>
          <text x="385" y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">並列・コンテキスト分離</text>

          <rect x="226" y="156" width="208" height="44" rx="6" fill="var(--bp-bg)" stroke="var(--bp-border)" />
          <text x="330" y="175" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bp-title)">Hooks &amp; Permissions (HITL)</text>
          <text x="330" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">PreToolUse / canUseTool / Claude on Bedrock</text>

          {/* Observability & Evaluations */}
          <rect x="196" y="246" width="268" height="76" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="330" y="270" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">Observability &amp; Evaluations</text>
          <text x="330" y="289" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">OpenInference / OpenTelemetry → CloudWatch</text>
          <text x="330" y="305" textAnchor="middle" fontSize="10" fill="var(--text-muted)">オンライン評価・トレース監査・A/B最適化</text>

          {/* Right Column: Memory, Gateway, Identity/Policy */}
          <rect x="498" y="18" width="206" height="90" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="601" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-text)">AgentCore Memory</text>
          <text x="601" y="61" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">STM（短期会話）+ LTM（長期記憶）</text>
          <text x="601" y="78" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Preference / Semantic / Episodic</text>
          <text x="601" y="94" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">KMS暗号化・Actor単位名前空間</text>

          <rect x="498" y="124" width="206" height="106" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="601" y="147" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-text)">Gateway + Policy</text>
          <text x="601" y="166" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">統一MCPエンドポイント &amp; Tool Search</text>
          <text x="601" y="183" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Dogwood (Cedar) 決定的ツール制御</text>
          <text x="601" y="200" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Mail / Calendar / Slack / Notion / API</text>
          <text x="601" y="216" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">+ AgentCore Identity (OAuth 3LO)</text>

          <rect x="498" y="246" width="206" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="601" y="270" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">Built-in Sandboxes</text>
          <text x="601" y="289" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Code Interpreter / Cloud Browser</text>
          <text x="601" y="305" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">API未対応Web操作・データ分析</text>

          {/* Arrows */}
          <line x1="162" y1="115" x2="194" y2="115" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow)" />
          <line x1="464" y1="68" x2="496" y2="68" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow)" />
          <line x1="464" y1="172" x2="496" y2="172" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow)" />
          <line x1="330" y1="232" x2="330" y2="244" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow)" />
          <line x1="464" y1="210" x2="496" y2="275" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="3 3" markerEnd="url(#arrow)" />
        </svg>
      );

    case 'agent-sdk-loop':
      return (
        <svg viewBox="0 0 720 250" role="img" aria-label="Claude Agent SDKのエージェントループとHooks制御">
          <defs>
            <marker id="arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          <rect x="20" y="36" width="126" height="72" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="83" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">1. コンテキスト収集</text>
          <text x="83" y="83" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Session / Memory</text>
          <text x="83" y="97" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Skills / CLAUDE.md</text>

          <rect x="180" y="36" width="136" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="248" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-text)">2. 推論・計画 (Claude)</text>
          <text x="248" y="83" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Amazon Bedrock 経由</text>
          <text x="248" y="97" textAnchor="middle" fontSize="10" fill="var(--text-muted)">次のツール/回答を決定</text>

          <rect x="350" y="36" width="154" height="72" rx="8" fill="var(--bp-bg)" stroke="var(--bp-border)" strokeWidth="1.5" />
          <text x="427" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--bp-title)">3. 制御ゲート</text>
          <text x="427" y="80" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">PreToolUse Hook</text>
          <text x="427" y="95" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Permissions / canUseTool</text>

          <rect x="538" y="36" width="160" height="72" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="618" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">4. ツール実行</text>
          <text x="618" y="80" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Built-in / MCP Gateway</text>
          <text x="618" y="95" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Subagents (並列処理)</text>

          <rect x="256" y="156" width="248" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="380" y="182" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">5. 観察・検証 (PostToolUse Hook)</text>
          <text x="380" y="200" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">監査ログ記録・チェックポイント保存・結果評価</text>
          <text x="380" y="214" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">目標達成まで 2〜5 を自律反復 → Stop Hook で完了</text>

          <line x1="146" y1="72" x2="178" y2="72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow2)" />
          <line x1="316" y1="72" x2="348" y2="72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow2)" />
          <line x1="504" y1="72" x2="536" y2="72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow2)" />
          <path d="M 618 108 L 618 189 L 506 189" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow2)" />
          <path d="M 256 189 L 248 189 L 248 110" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow2)" />
        </svg>
      );

    case 'agentcore-runtime':
      return (
        <svg viewBox="0 0 720 260" role="img" aria-label="AgentCore RuntimeのmicroVM隔離とセッションライフサイクル">
          <defs>
            <marker id="arrow3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Left: Invocations */}
          <rect x="18" y="34" width="150" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="93" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">InvokeAgentRuntime</text>
          <rect x="32" y="74" width="122" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="93" y="92" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-primary)">Session A (User 1)</text>
          <text x="93" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">HTTP / SSE / WS</text>

          <rect x="32" y="128" width="122" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="93" y="146" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-primary)">Session B (User 2)</text>
          <text x="93" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">非同期バックグラウンド</text>

          <text x="93" y="202" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">runtimeSessionId でルーティング</text>

          {/* Middle: Isolated microVMs */}
          <rect x="208" y="24" width="248" height="100" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="332" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-text)">microVM #1 (Session A 専用)</text>
          <text x="332" y="66" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">専用CPU / メモリ / ファイルシステム</text>
          <text x="332" y="83" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">BedrockAgentCoreApp + Claude SDK</text>
          <text x="332" y="100" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">MMDSv2 必須 / 最大8時間稼働</text>

          <rect x="208" y="138" width="248" height="100" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="332" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">microVM #2 (Session B 専用)</text>
          <text x="332" y="180" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">他ユーザーと物理・カーネル層で隔離</text>
          <text x="332" y="197" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">I/O待機中は CPU 課金ゼロ</text>
          <text x="332" y="214" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">終了時にメモリ・FSを安全に破棄</text>

          {/* Right: Cost & Lifecycle */}
          <rect x="492" y="24" width="210" height="214" rx="10" fill="var(--bp-bg)" stroke="var(--bp-border)" />
          <text x="597" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--bp-title)">ライフサイクル &amp; コスト特性</text>
          <text x="506" y="76" fontSize="10.5" fontWeight="700" fill="var(--text-primary)">1. Active 実行時</text>
          <text x="506" y="92" fontSize="10" fill="var(--text-secondary)">CPU + メモリを秒単位課金</text>

          <text x="506" y="120" fontSize="10.5" fontWeight="700" fill="var(--text-primary)">2. LLM/API 待機時 (I/O Wait)</text>
          <text x="506" y="136" fontSize="10" fill="var(--text-secondary)">CPU課金なし（メモリのみ課金）</text>

          <text x="506" y="164" fontSize="10.5" fontWeight="700" fill="var(--text-primary)">3. Idle タイムアウト (既定15分)</text>
          <text x="506" y="180" fontSize="10" fill="var(--text-secondary)">放置するとメモリ課金が継続！</text>
          <text x="506" y="196" fontSize="10" fontWeight="600" fill="var(--warn-title)">→ 完了時に明示的停止が鉄則</text>

          <line x1="168" y1="94" x2="206" y2="74" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow3)" />
          <line x1="168" y1="148" x2="206" y2="184" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow3)" />
          <line x1="456" y1="130" x2="490" y2="130" stroke="var(--bp-border)" strokeWidth="1.6" strokeDasharray="4 3" />
        </svg>
      );

    case 'agentcore-memory':
      return (
        <svg viewBox="0 0 720 270" role="img" aria-label="AgentCore Memoryの短期記憶と長期記憶パイプライン">
          <defs>
            <marker id="arrow4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Runtime */}
          <rect x="16" y="82" width="144" height="106" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="88" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">Claude Agent</text>
          <text x="88" y="132" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">会話ターン発生</text>
          <text x="88" y="150" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">actor_id: user_42</text>
          <text x="88" y="165" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">session_id: sess_09</text>

          {/* STM */}
          <rect x="198" y="82" width="166" height="106" rx="10" fill="var(--note-bg)" stroke="var(--note-border)" strokeWidth="1.4" />
          <text x="281" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--note-title)">Short-Term Memory</text>
          <text x="281" y="128" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">生イベントを即時保存</text>
          <text x="281" y="146" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">create_event() / list_events()</text>
          <text x="281" y="164" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">同一セッションの文脈復元</text>

          {/* LTM Extraction */}
          <rect x="406" y="18" width="296" height="234" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="554" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent-text)">Long-Term Memory (非同期自動抽出)</text>
          <text x="554" y="59" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">4つのビルトイン戦略 + KMS暗号化 + TTL管理</text>

          <rect x="424" y="72" width="124" height="72" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="486" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">User Preference</text>
          <text x="486" y="111" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">好み・時間帯・口調</text>
          <text x="486" y="126" textAnchor="middle" fontSize="9" fill="var(--accent-text)">/preferences/{'{actor}'}</text>

          <rect x="560" y="72" width="124" height="72" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="622" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Semantic</text>
          <text x="622" y="111" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">事実・人脈・PJ知識</text>
          <text x="622" y="126" textAnchor="middle" fontSize="9" fill="var(--accent-text)">/facts/{'{actor}'}</text>

          <rect x="424" y="158" width="124" height="72" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="486" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Episodic</text>
          <text x="486" y="197" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">過去の実行と教訓</text>
          <text x="486" y="212" textAnchor="middle" fontSize="9" fill="var(--accent-text)">/episodes/{'{actor}'}</text>

          <rect x="560" y="158" width="124" height="72" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="622" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Summary</text>
          <text x="622" y="197" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">セッション横断要約</text>
          <text x="622" y="212" textAnchor="middle" fontSize="9" fill="var(--accent-text)">/summaries/{'{sess}'}</text>

          {/* Arrows */}
          <line x1="160" y1="120" x2="196" y2="120" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow4)" />
          <line x1="364" y1="135" x2="404" y2="135" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow4)" />
          <path d="M 406 232 L 88 232 L 88 190" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#arrow4)" />
          <text x="245" y="224" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent-text)">次回セッション開始時にセマンティック検索して注入</text>
        </svg>
      );

    case 'gateway-identity-flow':
      return (
        <svg viewBox="0 0 720 270" role="img" aria-label="AgentCore GatewayとIdentityによるセキュアな外部アプリ連携フロー">
          <defs>
            <marker id="arrow5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          <rect x="16" y="42" width="136" height="176" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="84" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">Claude Agent</text>
          <text x="84" y="92" textAnchor="middle" fontSize="10" fill="var(--text-muted)">MCP Client</text>
          <rect x="28" y="112" width="112" height="44" rx="6" fill="var(--bg-subtle)" />
          <text x="84" y="131" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-primary)">1. Tool Search</text>
          <text x="84" y="146" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">必要ツールのみ取得</text>
          <rect x="28" y="164" width="112" height="40" rx="6" fill="var(--bg-subtle)" />
          <text x="84" y="182" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-primary)">2. tools/call</text>
          <text x="84" y="196" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Inbound JWT 付与</text>

          <rect x="190" y="22" width="290" height="224" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="335" y="46" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent-text)">AgentCore Gateway (統一MCP)</text>

          <rect x="208" y="62" width="254" height="46" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="335" y="81" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Inbound Auth + Rate Limit + WAF</text>
          <text x="335" y="97" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Cognito / Okta / Auth0 の JWT を検証</text>

          <rect x="208" y="118" width="254" height="48" rx="7" fill="var(--bp-bg)" stroke="var(--bp-border)" />
          <text x="335" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bp-title)">AgentCore Policy (Dogwood / Cedar)</text>
          <text x="335" y="155" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">ユーザー・ツール・引数条件を決定的に評価</text>

          <rect x="208" y="176" width="254" height="54" rx="7" fill="var(--note-bg)" stroke="var(--note-border)" />
          <text x="335" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--note-title)">AgentCore Identity (Token Vault)</text>
          <text x="335" y="213" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">OAuth 2.0 3LO / On-Behalf-Of トークン交換</text>
          <text x="335" y="225" textAnchor="middle" fontSize="9" fill="var(--text-muted)">未認可時は Consent Portal URL を返却</text>

          <rect x="520" y="34" width="184" height="56" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="612" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">Google / Microsoft</text>
          <text x="612" y="75" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Calendar / Gmail / Drive</text>

          <rect x="520" y="106" width="184" height="56" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="612" y="129" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">Slack / Notion / GitHub</text>
          <text x="612" y="147" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">OpenAPI / 外部MCP</text>

          <rect x="520" y="178" width="184" height="56" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="612" y="201" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">自社バックエンド</text>
          <text x="612" y="219" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">AWS Lambda / API Gateway</text>

          <line x1="152" y1="134" x2="188" y2="134" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow5)" />
          <line x1="480" y1="62" x2="518" y2="62" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow5)" />
          <line x1="480" y1="134" x2="518" y2="134" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow5)" />
          <line x1="480" y1="204" x2="518" y2="204" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow5)" />
        </svg>
      );

    case 'defense-in-depth':
      return (
        <svg viewBox="0 0 720 260" role="img" aria-label="多層防御アーキテクチャとObservability">
          <rect x="20" y="20" width="680" height="50" rx="8" fill="var(--tip-bg)" stroke="var(--tip-border)" />
          <text x="40" y="42" fontSize="12" fontWeight="700" fill="var(--tip-title)">Layer 1: アプリケーション層（Claude Agent SDK）</text>
          <text x="40" y="59" fontSize="10.5" fill="var(--text-secondary)">PreToolUse Hook による入力検証 / canUseTool による破壊的操作のユーザー承認（HITL）</text>

          <rect x="20" y="84" width="680" height="50" rx="8" fill="var(--bp-bg)" stroke="var(--bp-border)" />
          <text x="40" y="106" fontSize="12" fontWeight="700" fill="var(--bp-title)">Layer 2: ツール境界層（AgentCore Gateway + Policy）</text>
          <text x="40" y="123" fontSize="10.5" fill="var(--text-secondary)">Dogwood (Cedar) による決定的ポリシー評価（金額上限・送信先ドメイン・時間帯制約）</text>

          <rect x="20" y="148" width="680" height="50" rx="8" fill="var(--note-bg)" stroke="var(--note-border)" />
          <text x="40" y="170" fontSize="12" fontWeight="700" fill="var(--note-title)">Layer 3: インフラ・コンテンツ層（Runtime microVM + Bedrock Guardrails + VPC）</text>
          <text x="40" y="187" fontSize="10.5" fill="var(--text-secondary)">セッション物理隔離・MMDSv2・PIIマスキング・PrivateLink によるネットワーク分離</text>

          <rect x="20" y="212" width="680" height="36" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="360" y="234" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">横断監査: OpenInference / OpenTelemetry → CloudWatch Observability + CloudTrail + AgentCore Evaluations</text>
        </svg>
      );

    case 'design-patterns-overview':
      return (
        <svg viewBox="0 0 720 250" role="img" aria-label="Muse型アプリの5大設計パターン全体マップ">
          <rect x="18" y="20" width="214" height="96" rx="9" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="32" y="44" fontSize="11.5" fontWeight="700" fill="var(--accent-text)">01. 非同期バックグラウンド</text>
          <text x="32" y="64" fontSize="10" fill="var(--text-secondary)">アプリ終了後も microVM で継続</text>
          <text x="32" y="80" fontSize="10" fill="var(--text-muted)">SQS / EventBridge + Runtime</text>
          <text x="32" y="96" fontSize="10" fill="var(--text-muted)">完了時に Push 通知</text>

          <rect x="252" y="20" width="214" height="96" rx="9" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="266" y="44" fontSize="11.5" fontWeight="700" fill="var(--accent-text)">02. オーケストレーター × Subagents</text>
          <text x="266" y="64" fontSize="10" fill="var(--text-secondary)">調査・予約・起案を並列分担</text>
          <text x="266" y="80" fontSize="10" fill="var(--text-muted)">コンテキスト汚染を防止</text>
          <text x="266" y="96" fontSize="10" fill="var(--text-muted)">最小権限のツール分離</text>

          <rect x="486" y="20" width="214" height="96" rx="9" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="500" y="44" fontSize="11.5" fontWeight="700" fill="var(--accent-text)">03. HITL 承認ゲート</text>
          <text x="500" y="64" fontSize="10" fill="var(--text-secondary)">メール送信・購入直前で一時停止</text>
          <text x="500" y="80" fontSize="10" fill="var(--text-muted)">Session 保存 → UI承認 → Resume</text>
          <text x="500" y="96" fontSize="10" fill="var(--text-muted)">canUseTool + Cedar Policy</text>

          <rect x="130" y="136" width="218" height="96" rx="9" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="144" y="160" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">04. プロアクティブ先回り提案</text>
          <text x="144" y="180" fontSize="10" fill="var(--text-secondary)">EventBridge で毎朝・予定前に起動</text>
          <text x="144" y="196" fontSize="10" fill="var(--text-muted)">Memory LTM × Gateway で情報統合</text>
          <text x="144" y="212" fontSize="10" fill="var(--text-muted)">提案カードを生成して通知</text>

          <rect x="372" y="136" width="218" height="96" rx="9" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="386" y="160" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">05. Sandbox &amp; Browser 併用</text>
          <text x="386" y="180" fontSize="10" fill="var(--text-secondary)">API非対応Webサイトを安全操作</text>
          <text x="386" y="196" fontSize="10" fill="var(--text-muted)">AgentCore Browser (Live View)</text>
          <text x="386" y="212" fontSize="10" fill="var(--text-muted)">Code Interpreter で集計・グラフ化</text>
        </svg>
      );

    case 'roadmap-phases':
      return (
        <svg viewBox="0 0 720 180" role="img" aria-label="4段階の実装ロードマップ">
          <defs>
            <marker id="arrow6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          <rect x="16" y="34" width="154" height="114" rx="9" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="93" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-text)">Phase 1 (Week 1-2)</text>
          <text x="93" y="78" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">ローカル MVP</text>
          <text x="93" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Claude Agent SDK</text>
          <text x="93" y="113" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Bedrock + 基本Tools</text>
          <text x="93" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Hooks &amp; Subagents検証</text>

          <rect x="196" y="34" width="154" height="114" rx="9" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="273" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-text)">Phase 2 (Week 3-4)</text>
          <text x="273" y="78" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">Runtime &amp; Memory</text>
          <text x="273" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">AgentCore Runtime化</text>
          <text x="273" y="113" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">STM + LTM 記憶導入</text>
          <text x="273" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">SSE / 非同期実行対応</text>

          <rect x="376" y="34" width="154" height="114" rx="9" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="453" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-text)">Phase 3 (Week 5-6)</text>
          <text x="453" y="78" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">外部連携 &amp; 防御</text>
          <text x="453" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Gateway (MCP統一)</text>
          <text x="453" y="113" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Identity OAuth 3LO</text>
          <text x="453" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Policy &amp; HITL承認UI</text>

          <rect x="556" y="34" width="148" height="114" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="630" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-text)">Phase 4 (Week 7+)</text>
          <text x="630" y="78" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">本番運用 &amp; 進化</text>
          <text x="630" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">CloudWatch OTEL</text>
          <text x="630" y="113" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Evaluations 自動評価</text>
          <text x="630" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">先回り提案・コスト最適化</text>

          <line x1="170" y1="91" x2="194" y2="91" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow6)" />
          <line x1="350" y1="91" x2="374" y2="91" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow6)" />
          <line x1="530" y1="91" x2="554" y2="91" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow6)" />
        </svg>
      );

    case 'auth-protocols-map':
      return (
        <svg viewBox="0 0 720 310" role="img" aria-label="Muse型アプリにおけるOIDC・SAML・OAuth 2.0・SigV4の使い分け全体マップ">
          <defs>
            <marker id="arrow7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Enterprise IdP (SAML) */}
          <rect x="16" y="18" width="154" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="93" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">企業 IdP (Okta / Entra)</text>
          <text x="93" y="60" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">社内SSO / 従業員アカウント</text>
          <text x="93" y="74" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--bp-title)">SAML 2.0 (XML) で連携</text>

          {/* User + App */}
          <rect x="16" y="122" width="154" height="84" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="93" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">ユーザー / アプリ</text>
          <text x="93" y="167" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">iOS / Web フロントエンド</text>
          <text x="93" y="185" textAnchor="middle" fontSize="9.5" fill="var(--accent-text)">OIDC でログイン → JWT取得</text>

          {/* Cognito / Auth Broker */}
          <rect x="210" y="18" width="168" height="68" rx="8" fill="var(--note-bg)" stroke="var(--note-border)" />
          <text x="294" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--note-title)">Amazon Cognito / IdP</text>
          <text x="294" y="60" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">SAML を吸収して OIDC JWT を発行</text>
          <text x="294" y="74" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">(ID Token + Access Token)</text>

          {/* AgentCore Runtime & Gateway */}
          <rect x="210" y="122" width="234" height="168" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="327" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-text)">AgentCore Runtime / Gateway</text>

          <rect x="226" y="160" width="202" height="48" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="327" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-primary)">Inbound Auth (OIDC / JWT検証)</text>
          <text x="327" y="196" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Authorization: Bearer &lt;JWT&gt;</text>

          <rect x="226" y="220" width="202" height="54" rx="6" fill="var(--bp-bg)" stroke="var(--bp-border)" />
          <text x="327" y="240" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bp-title)">AgentCore Identity (Token Vault)</text>
          <text x="327" y="256" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">IAMロール(STS) + 外部OAuthトークン保管</text>

          {/* Right Top: AWS Services (SigV4) */}
          <rect x="498" y="42" width="206" height="102" rx="10" fill="var(--tip-bg)" stroke="var(--tip-border)" strokeWidth="1.4" />
          <text x="601" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--tip-title)">AWS 内部サービス群</text>
          <text x="601" y="86" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Bedrock (Claude) / AgentCore Memory</text>
          <text x="601" y="102" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">S3 / DynamoDB / Lambda</text>
          <text x="601" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--tip-title)">認証方式: AWS SigV4 署名</text>

          {/* Right Bottom: External SaaS (OAuth 2.0 3LO) */}
          <rect x="498" y="176" width="206" height="114" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="601" y="200" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">外部 SaaS / 個人アプリ</text>
          <text x="601" y="220" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Gmail / Google Calendar</text>
          <text x="601" y="236" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Slack / Notion / GitHub</text>
          <text x="601" y="258" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-text)">認可方式: OAuth 2.0 (3LO)</text>
          <text x="601" y="274" textAnchor="middle" fontSize="9" fill="var(--text-muted)">ユーザー同意済みの Access Token</text>

          {/* Arrows */}
          <line x1="170" y1="52" x2="208" y2="52" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow7)" />
          <line x1="93" y1="122" x2="220" y2="86" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow7)" />
          <line x1="170" y1="176" x2="208" y2="176" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow7)" />
          <line x1="444" y1="148" x2="496" y2="98" stroke="var(--tip-border)" strokeWidth="1.8" markerEnd="url(#arrow7)" />
          <line x1="444" y1="242" x2="496" y2="242" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow7)" />
        </svg>
      );

    case 'generative-ui-stack':
      return (
        <svg viewBox="0 0 720 275" role="img" aria-label="Claude Agent SDK × AgentCore Runtime × AG-UI × A2UI 1.0 の Generative UI 構成図">
          <defs>
            <marker id="arrow8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Left: AgentCore Runtime (AG-UI Protocol) */}
          <rect x="16" y="20" width="236" height="232" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="134" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-text)">AgentCore Runtime (AG-UI)</text>
          <text x="134" y="60" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">protocol: AG-UI（認証・隔離・スケール自動化）</text>

          <rect x="30" y="74" width="208" height="72" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="134" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Claude Agent SDK (TS)</text>
          <text x="134" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">思考ループ・ツール実行・Subagents</text>
          <text x="134" y="130" textAnchor="middle" fontSize="9.5" fill="var(--accent-text)">+ A2UI 宣言的UI生成ツール</text>

          <rect x="30" y="158" width="208" height="78" rx="7" fill="var(--bp-bg)" stroke="var(--bp-border)" />
          <text x="134" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--bp-title)">AG-UI Adapter (@ag-ui)</text>
          <text x="134" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">SDKイベントを標準AG-UIイベントへ変換</text>
          <text x="134" y="214" textAnchor="middle" fontSize="9" fill="var(--text-muted)">TEXT / TOOL_CALL / STATE_DELTA / A2UI</text>

          {/* Middle: Transport Stream */}
          <rect x="282" y="66" width="146" height="140" rx="9" fill="var(--note-bg)" stroke="var(--note-border)" strokeDasharray="4 3" />
          <text x="355" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--note-title)">AG-UI ストリーム</text>
          <text x="355" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">SSE 双方向イベント</text>
          <text x="355" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-primary)">① 状態同期 (Shared State)</text>
          <text x="355" y="154" textAnchor="middle" fontSize="9.5" fill="var(--text-primary)">② A2UI JSONL UI定義</text>
          <text x="355" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-primary)">③ HITL 承認リクエスト</text>
          <text x="355" y="192" textAnchor="middle" fontSize="9" fill="var(--text-muted)">← ユーザー操作を返送</text>

          {/* Right: Frontend (React / Expo) */}
          <rect x="458" y="20" width="246" height="232" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="581" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">クライアント (Next.js / Expo)</text>
          <text x="581" y="60" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">CopilotKit / A2UI Renderer</text>

          <rect x="474" y="74" width="214" height="50" rx="7" fill="var(--tip-bg)" stroke="var(--tip-border)" />
          <text x="581" y="95" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--tip-title)">自社デザインシステム・カタログ</text>
          <text x="581" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">承認カード / 日程ピッカー / 比較表</text>

          <rect x="474" y="136" width="214" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <text x="581" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-primary)">安全境界：実行コードは受け取らない</text>
          <text x="581" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">JSONデータのみを信頼済みUIで描画</text>

          <rect x="474" y="196" width="214" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border-subtle)" />
          <text x="581" y="214" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-primary)">Web / iOS / Android で同一仕様</text>
          <text x="581" y="229" textAnchor="middle" fontSize="9" fill="var(--text-muted)">ボタン押下 → 双方向アクション返送</text>

          {/* Arrows */}
          <line x1="252" y1="136" x2="280" y2="136" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow8)" />
          <line x1="428" y1="136" x2="456" y2="136" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow8)" />
        </svg>
      );

    case 'go-ecs-agui-passthrough':
      return (
        <svg viewBox="0 0 720 300" role="img" aria-label="React SPA × 既存 Go ECS（認証＆AG-UIパススルー）× AgentCore Runtime (TS) の構成図">
          <defs>
            <marker id="arrow9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Left: React SPA */}
          <rect x="14" y="68" width="144" height="164" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="86" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">React SPA</text>
          <text x="86" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Vite + CopilotKit / A2UI</text>
          <rect x="26" y="128" width="120" height="40" rx="6" fill="var(--bg-subtle)" />
          <text x="86" y="146" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-primary)">自社認証 Cookie/Token</text>
          <text x="86" y="160" textAnchor="middle" fontSize="9" fill="var(--text-muted)">POST /api/v2/agui</text>
          <rect x="26" y="176" width="120" height="42" rx="6" fill="var(--tip-bg)" stroke="var(--tip-border)" />
          <text x="86" y="194" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--tip-title)">AG-UI SSE 受信</text>
          <text x="86" y="209" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">承認UI・動的カード描画</text>

          {/* Middle: ALB + Existing Go ECS */}
          <rect x="190" y="18" width="268" height="264" rx="10" fill="var(--note-bg)" stroke="var(--note-border)" strokeWidth="1.5" />
          <text x="324" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--note-title)">ALB + 既存 Go ECS サービス</text>
          <text x="324" y="58" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">ALB Idle Timeout 300s+ / SSE Keep-Alive</text>

          <rect x="206" y="72" width="236" height="48" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="324" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-primary)">1. 自社 Go 認証ミドルウェア</text>
          <text x="324" y="108" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">トークン検証 → userId 確定（偽装防止）</text>

          <rect x="206" y="132" width="236" height="72" rx="7" fill="var(--bp-bg)" stroke="var(--bp-border)" />
          <text x="324" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--bp-title)">2. 新ルート: /api/v2/agui (パススルー)</text>
          <text x="324" y="169" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">ECS タスクロール (SigV4) で Runtime 呼出</text>
          <text x="324" y="184" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Custom-Actor-Id 付与 &amp; Flush() で SSE 転送</text>
          <text x="324" y="198" textAnchor="middle" fontSize="9" fill="var(--text-muted)">WriteDeadline 解除 + 25秒ごと Heartbeat</text>

          <rect x="206" y="216" width="236" height="50" rx="7" fill="var(--bg-subtle)" stroke="var(--border-subtle)" strokeDasharray="3 3" />
          <text x="324" y="237" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-secondary)">既存ルート: /api/v1/chat (そのまま維持)</text>
          <text x="324" y="254" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">既存 Gemini エージェント → 段階移行 (Strangler)</text>

          {/* Right Top: AgentCore Runtime */}
          <rect x="492" y="18" width="214" height="156" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="599" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-text)">AgentCore Runtime (TS)</text>
          <text x="599" y="59" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">arm64 コンテナ / AG-UI 契約</text>
          <rect x="506" y="72" width="186" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="599" y="91" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-primary)">Claude Agent SDK (TS)</text>
          <text x="599" y="106" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Bedrock (Claude) + AG-UI Adapter</text>
          <rect x="506" y="124" width="186" height="38" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="599" y="141" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-primary)">microVM セッション隔離</text>
          <text x="599" y="155" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Actor-Id でユーザー単位分離</text>

          {/* Right Bottom: Memory / Gateway / Policy */}
          <rect x="492" y="192" width="214" height="90" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="599" y="216" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">AgentCore 周辺基盤</text>
          <text x="599" y="236" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Memory (STM / LTM)</text>
          <text x="599" y="253" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Gateway (MCP) + Identity (OAuth)</text>
          <text x="599" y="270" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Policy (Cedar) + Observability</text>

          {/* Arrows */}
          <line x1="158" y1="150" x2="188" y2="150" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow9)" />
          <line x1="458" y1="130" x2="490" y2="105" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow9)" />
          <line x1="599" y1="174" x2="599" y2="190" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow9)" />
        </svg>
      );
  }
};
