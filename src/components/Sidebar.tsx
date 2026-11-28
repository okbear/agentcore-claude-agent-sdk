import React from 'react';
import { CheckCircle2, Home } from 'lucide-react';
import type { Chapter } from '../types/book';

interface SidebarProps {
  chapters: Chapter[];
  activeChapterId: string | null;
  completedIds: string[];
  isOpen: boolean;
  onClose: () => void;
  onSelectHome: () => void;
  onSelectChapter: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  chapters,
  activeChapterId,
  completedIds,
  isOpen,
  onClose,
  onSelectHome,
  onSelectChapter,
}) => {
  const pct =
    chapters.length > 0
      ? Math.round((completedIds.length / chapters.length) * 100)
      : 0;

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="教本の目次">
        <div className="sidebar-progress-box">
          <div className="sidebar-progress-top">
            <span>学習の進捗</span>
            <span>{pct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <button
          type="button"
          className={`sidebar-home-btn ${activeChapterId === null ? 'active' : ''}`}
          onClick={() => {
            onSelectHome();
            onClose();
          }}
        >
          <Home size={16} />
          <span>表紙・全体ロードマップ</span>
        </button>

        <div className="sidebar-nav-label">全 {chapters.length} 章</div>
        <ul className="chapter-nav-list">
          {chapters.map((ch) => {
            const isCompleted = completedIds.includes(ch.id);
            const isActive = activeChapterId === ch.id;
            return (
              <li key={ch.id}>
                <button
                  type="button"
                  className={`chapter-nav-btn ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    onSelectChapter(ch.id);
                    onClose();
                  }}
                >
                  <span className="chapter-nav-num">{ch.number}</span>
                  <span className="chapter-nav-text">
                    <span className="chapter-nav-title">{ch.title}</span>
                    <span className="chapter-nav-meta">約{ch.readingMinutes}分</span>
                  </span>
                  {isCompleted && (
                    <CheckCircle2
                      size={15}
                      className="chapter-check"
                      aria-label="読了済み"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
};
