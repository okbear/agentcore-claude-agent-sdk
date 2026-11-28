import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import type { Chapter } from '../types/book';
import { ChapterQuiz, ContentBlockRenderer } from './ContentBlocks';

interface ChapterViewProps {
  chapter: Chapter;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  onSelectChapter: (id: string) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  prevChapter,
  nextChapter,
  isCompleted,
  onToggleComplete,
  onSelectChapter,
}) => {
  return (
    <article className="reader-column">
      <header className="chapter-header">
        <div className="chapter-meta-row">
          <span className="chapter-num-label">
            {chapter.id.startsWith('appendix') ? `Appendix · ${chapter.number}` : `Chapter ${chapter.number}`}
          </span>
          <span className="chapter-part-label">{chapter.part}</span>
          <span className="reading-time">
            <Clock size={13} />
            読了目安 約{chapter.readingMinutes}分
          </span>
        </div>
        <h1 className="chapter-h1">{chapter.title}</h1>
        <p className="chapter-subtitle">{chapter.subtitle}</p>
        <div className="tag-row">
          {chapter.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <aside className="takeaways-box" aria-label="この章で学べること">
        <h2 className="takeaways-title">
          <Sparkles size={15} />
          この章のゴール・要点
        </h2>
        <ul className="takeaways-list">
          {chapter.keyTakeaways.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </aside>

      {chapter.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="chapter-section"
        >
          <h2 className="section-h2">{section.title}</h2>
          {section.blocks.map((block, idx) => (
            <ContentBlockRenderer key={idx} block={block} />
          ))}
        </section>
      ))}

      {chapter.quiz.length > 0 && (
        <ChapterQuiz key={chapter.id} chapterId={chapter.id} questions={chapter.quiz} />
      )}

      <footer className="chapter-footer">
        <div className="complete-row">
          <span className="complete-text">
            {isCompleted
              ? 'この章は読了済みとして記録されています。'
              : '読み終えたら、進捗バーに記録しておきましょう。'}
          </span>
          <button
            type="button"
            className={isCompleted ? 'btn-secondary' : 'btn-primary'}
            onClick={() => onToggleComplete(chapter.id)}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 size={16} />
                <span>読了済み（取り消す）</span>
              </>
            ) : (
              <>
                <BookmarkCheck size={16} />
                <span>この章を読了にする</span>
              </>
            )}
          </button>
        </div>

        <nav className="nav-prev-next" aria-label="前後の章へ移動">
          {prevChapter ? (
            <button
              type="button"
              className="nav-card"
              onClick={() => onSelectChapter(prevChapter.id)}
            >
              <span className="nav-card-dir">
                <ArrowLeft size={13} />
                前の章 · Ch.{prevChapter.number}
              </span>
              <span className="nav-card-title">{prevChapter.title}</span>
            </button>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <button
              type="button"
              className="nav-card next"
              onClick={() => onSelectChapter(nextChapter.id)}
            >
              <span className="nav-card-dir">
                次の章 · Ch.{nextChapter.number}
                <ArrowRight size={13} />
              </span>
              <span className="nav-card-title">{nextChapter.title}</span>
            </button>
          ) : (
            <div />
          )}
        </nav>
      </footer>
    </article>
  );
};
