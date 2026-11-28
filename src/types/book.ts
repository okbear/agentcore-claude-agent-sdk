export type ThemeMode = 'light' | 'sepia' | 'dark';
export type FontSize = 'sm' | 'md' | 'lg';

export type DiagramId =
  | 'muse-architecture'
  | 'agent-sdk-loop'
  | 'agentcore-runtime'
  | 'agentcore-memory'
  | 'gateway-identity-flow'
  | 'defense-in-depth'
  | 'design-patterns-overview'
  | 'roadmap-phases'
  | 'auth-protocols-map'
  | 'generative-ui-stack'
  | 'go-ecs-agui-passthrough';

export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface ListBlock {
  type: 'list';
  ordered?: boolean;
  items: {
    lead?: string;
    text: string;
  }[];
}

export interface CalloutBlock {
  type: 'callout';
  variant: 'note' | 'tip' | 'warning' | 'best-practice';
  title: string;
  body: string;
}

export interface CodeBlock {
  type: 'code';
  language: string;
  filename?: string;
  caption?: string;
  code: string;
}

export interface TableBlock {
  type: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface DiagramBlock {
  type: 'diagram';
  diagramId: DiagramId;
  title: string;
  caption: string;
}

export interface TabsBlock {
  type: 'tabs';
  tabs: {
    label: string;
    summary: string;
    code?: string;
    language?: string;
    points?: string[];
  }[];
}

export interface ChecklistBlock {
  type: 'checklist';
  title: string;
  items: {
    label: string;
    detail: string;
  }[];
}

export type ContentBlock =
  | ParagraphBlock
  | ListBlock
  | CalloutBlock
  | CodeBlock
  | TableBlock
  | DiagramBlock
  | TabsBlock
  | ChecklistBlock;

export interface Section {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Chapter {
  id: string;
  number: string;
  part: string;
  title: string;
  subtitle: string;
  readingMinutes: number;
  tags: string[];
  keyTakeaways: string[];
  sections: Section[];
  quiz: QuizQuestion[];
}
