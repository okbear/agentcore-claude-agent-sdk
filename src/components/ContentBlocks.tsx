import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  Copy,
  Info,
  Lightbulb,
} from 'lucide-react';
import type { ContentBlock, QuizQuestion } from '../types/book';
import { ArchitectureDiagram } from './ArchitectureDiagrams';

/**
 * Renders inline backtick code spans (`code`) and **bold** spans safely without dangerouslySetInnerHTML.
 */
export function renderRichText(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const CodeBlockView: React.FC<{
  language: string;
  filename?: string;
  caption?: string;
  code: string;
}> = ({ language, filename, caption, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  return (
    <div className="code-wrapper">
      <div className="code-header">
        <div className="code-meta">
          <span className="code-lang">{language}</span>
          {filename && <span className="code-filename">{filename}</span>}
        </div>
        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          aria-label="コードをコピー"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'コピー済み' : 'コピー'}</span>
        </button>
      </div>
      <pre className="code-pre">
        <code>{code}</code>
      </pre>
      {caption && <div className="code-caption">{caption}</div>}
    </div>
  );
};

const TabsBlockView: React.FC<{
  tabs: {
    label: string;
    summary: string;
    code?: string;
    language?: string;
    points?: string[];
  }[];
}> = ({ tabs }) => {
  const [active, setActive] = useState(0);
  const current = tabs[active] ?? tabs[0];

  return (
    <div className="tabs-container">
      <div className="tabs-bar" role="tablist">
        {tabs.map((tab, idx) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={idx === active}
            className={`tab-btn ${idx === active ? 'active' : ''}`}
            onClick={() => setActive(idx)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel">
        <p className="tab-summary">{renderRichText(current.summary)}</p>
        {current.points && current.points.length > 0 && (
          <ul className="tab-points">
            {current.points.map((pt, i) => (
              <li key={i}>{renderRichText(pt)}</li>
            ))}
          </ul>
        )}
        {current.code && (
          <CodeBlockView
            language={current.language || 'python'}
            code={current.code}
          />
        )}
      </div>
    </div>
  );
};

export const ContentBlockRenderer: React.FC<{ block: ContentBlock }> = ({ block }) => {
  switch (block.type) {
    case 'paragraph':
      return <p className="prose-p">{renderRichText(block.text)}</p>;

    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag className="prose-list">
          {block.items.map((item, idx) => (
            <li key={idx}>
              {item.lead && <span className="prose-list-lead">{item.lead}：</span>}
              {renderRichText(item.text)}
            </li>
          ))}
        </Tag>
      );
    }

    case 'callout': {
      const icon =
        block.variant === 'tip' ? (
          <Lightbulb size={16} />
        ) : block.variant === 'warning' ? (
          <AlertTriangle size={16} />
        ) : block.variant === 'best-practice' ? (
          <Award size={16} />
        ) : (
          <Info size={16} />
        );

      return (
        <aside className={`callout ${block.variant}`}>
          <div className="callout-header">
            {icon}
            <span>{block.title}</span>
          </div>
          <p className="callout-body">{renderRichText(block.body)}</p>
        </aside>
      );
    }

    case 'code':
      return (
        <CodeBlockView
          language={block.language}
          filename={block.filename}
          caption={block.caption}
          code={block.code}
        />
      );

    case 'table':
      return (
        <div className="table-scroll">
          <table className="data-table">
            {block.caption && <caption>{block.caption}</caption>}
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>{renderRichText(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'diagram':
      return (
        <figure className="diagram-figure">
          <div className="diagram-title">{block.title}</div>
          <div className="diagram-svg-wrap">
            <ArchitectureDiagram diagramId={block.diagramId} />
          </div>
          <figcaption className="diagram-caption">{block.caption}</figcaption>
        </figure>
      );

    case 'tabs':
      return <TabsBlockView tabs={block.tabs} />;

    case 'checklist':
      return (
        <div className="checklist-card">
          <h4 className="checklist-title">{block.title}</h4>
          <ul className="checklist-items">
            {block.items.map((item, idx) => (
              <li key={idx} className="checklist-item">
                <span className="checklist-bullet" aria-hidden="true">
                  <Check size={12} />
                </span>
                <div>
                  <span className="checklist-label">{item.label}</span>
                  {' — '}
                  <span className="checklist-detail">{renderRichText(item.detail)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      );
  }
};

export const ChapterQuiz: React.FC<{
  chapterId: string;
  questions: QuizQuestion[];
}> = ({ chapterId, questions }) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  React.useEffect(() => {
    setAnswers({});
  }, [chapterId]);

  return (
    <section className="quiz-box" aria-label="理解度チェック">
      <h3 className="quiz-header">理解度チェック</h3>
      <p className="quiz-intro">
        この章の要点を30秒で振り返りましょう。選択肢をタップすると解説が表示されます。
      </p>
      {questions.map((q, qIdx) => {
        const selected = answers[qIdx];
        const answered = selected !== undefined;
        return (
          <div key={`${chapterId}-q-${qIdx}`} className="quiz-item">
            <p className="quiz-q">
              Q{qIdx + 1}. {renderRichText(q.question)}
            </p>
            <div className="quiz-options">
              {q.options.map((opt, oIdx) => {
                let stateClass = '';
                if (answered) {
                  if (oIdx === q.correctIndex) stateClass = 'correct';
                  else if (oIdx === selected) stateClass = 'wrong';
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    className={`quiz-opt ${stateClass}`}
                    disabled={answered}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                    }
                  >
                    {renderRichText(opt)}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className="quiz-explanation">
                <strong>
                  {selected === q.correctIndex ? '正解！ ' : '惜しい！ '}
                </strong>
                {renderRichText(q.explanation)}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
};
