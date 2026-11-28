import React from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import type { Chapter } from '../types/book';

interface HomeViewProps {
  chapters: Chapter[];
  completedIds: string[];
  lastChapterId: string | null;
  onSelectChapter: (id: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  chapters,
  completedIds,
  lastChapterId,
  onSelectChapter,
}) => {
  const totalMinutes = chapters.reduce((acc, ch) => acc + ch.readingMinutes, 0);
  const resumeChapter =
    chapters.find((c) => c.id === lastChapterId) ??
    chapters.find((c) => !completedIds.includes(c.id)) ??
    chapters[0];

  return (
    <div className="reader-column">
      <section className="cover-hero">
        <p className="cover-kicker">Architecture Handbook · 2026 Edition</p>
        <h1 className="cover-title">
          Claude Agent SDK × AWS AgentCore 実践設計教本
        </h1>
        <p className="cover-lead">
          「アプリを閉じても自律的に動き、自分の好みや文脈を覚え、メール・カレンダー・外部ツールを安全に横断操作する」――そんな
          <strong>Muse型パーソナルAIエージェント</strong>を、Anthropic の{' '}
          <code>Claude Agent SDK</code> と AWS の{' '}
          <code>Amazon Bedrock AgentCore</code>（Runtime / Memory / Gateway /
          Identity / Policy / Observability）で設計・実装するための実践ガイドです。
          1章あたり約6〜10分で読めるため、移動時間や空き時間のインプットに最適です。
        </p>

        <div className="cover-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => onSelectChapter(resumeChapter.id)}
          >
            <span>
              {completedIds.length > 0 || lastChapterId
                ? `続きから読む（Ch.${resumeChapter.number}）`
                : '第1章から読み始める'}
            </span>
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onSelectChapter(chapters[6].id)}
          >
            設計パターン集（Ch.07）を見る
          </button>
        </div>

        <div className="cover-stats">
          <div className="stat-card">
            <div className="stat-value">全 {chapters.length} 章</div>
            <div className="stat-label">基礎概念 → コア基盤 → 本番設計パターン</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">約 {totalMinutes} 分</div>
            <div className="stat-label">1章 6〜10分のスキマ時間設計</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {completedIds.length} / {chapters.length} 読了
            </div>
            <div className="stat-label">進捗はブラウザに自動保存</div>
          </div>
        </div>
      </section>

      <section aria-label="章立て一覧">
        <h2 className="cover-section-heading">カリキュラム・章立て</h2>
        <div className="chapter-grid">
          {chapters.map((ch) => {
            const done = completedIds.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                className="chapter-card"
                onClick={() => onSelectChapter(ch.id)}
              >
                <div className="chapter-card-left">
                  <span className="chapter-card-num">
                    {ch.id.startsWith('appendix') ? ch.number : `Ch.${ch.number}`}
                  </span>
                  <div>
                    <div className="chapter-card-part">{ch.part}</div>
                    <h3 className="chapter-card-title">{ch.title}</h3>
                    <p className="chapter-card-sub">{ch.subtitle}</p>
                    <div className="tag-row">
                      {ch.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="chapter-card-right">
                  <span className="reading-time">
                    <Clock size={13} />約{ch.readingMinutes}分
                  </span>
                  {done && (
                    <span className="read-badge">
                      <CheckCircle2 size={12} />
                      読了
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
