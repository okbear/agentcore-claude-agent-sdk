import type { Chapter } from '../types/book';
import { ch01MuseOverview } from './chapters/ch01-muse-overview';
import { ch02ClaudeAgentSdk } from './chapters/ch02-claude-agent-sdk';
import { ch03AgentcoreRuntime } from './chapters/ch03-agentcore-runtime';
import { ch04AgentcoreMemory } from './chapters/ch04-agentcore-memory';
import { ch05AgentcoreGatewayIdentity } from './chapters/ch05-agentcore-gateway-identity';
import { ch06GovernanceObservability } from './chapters/ch06-governance-observability';
import { ch07DesignPatterns } from './chapters/ch07-design-patterns';
import { ch08RoadmapReference } from './chapters/ch08-roadmap-reference';
import { ch09GenerativeUi } from './chapters/ch09-generative-ui';
import { ch09AuthAppendix } from './chapters/ch09-auth-appendix';

export const BOOK_CHAPTERS: Chapter[] = [
  ch01MuseOverview,
  ch02ClaudeAgentSdk,
  ch03AgentcoreRuntime,
  ch04AgentcoreMemory,
  ch05AgentcoreGatewayIdentity,
  ch06GovernanceObservability,
  ch07DesignPatterns,
  ch08RoadmapReference,
  ch09GenerativeUi,
  ch09AuthAppendix,
];
