import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Chapter } from '../types/book';

interface SearchModalProps {
  isOpen: boolean;
  chapters: Chapter[];
  onClose: () => void;
  onNavigate: (chapterId: string, sectionId?: string) => void;
}

interface SearchHit {
  chapterId: string;
  chapterNum: string;
  sectionId?: string;
  title: string;
  snippet: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  chapters,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return chapters.map((ch) => ({
        chapterId: ch.id,
        chapterNum: `Chapter ${ch.number}`,
        title: ch.title,
        snippet: ch.subtitle,
      }));
    }

    const results: SearchHit[] = [];
    for (const ch of chapters) {
      const chText = `${ch.title} ${ch.subtitle} ${ch.tags.join(' ')}`.toLowerCase();
      if (chText.includes(q)) {
        results.push({
          chapterId: ch.id,
          chapterNum: `Chapter ${ch.number}`,
          title: ch.title,
          snippet: ch.subtitle,
        });
      }

      for (const sec of ch.sections) {
        const blockTexts = sec.blocks
          .map((b) => {
            if (b.type === 'paragraph') return b.text;
            if (b.type === 'callout') return `${b.title} ${b.body}`;
            if (b.type === 'list') return b.items.map((i) => `${i.lead ?? ''} ${i.text}`).join(' ');
            if (b.type === 'code') return b.code;
            if (b.type === 'table') return b.rows.flat().join(' ');
            if (b.type === 'checklist') return b.items.map((i) => `${i.label} ${i.detail}`).join(' ');
            return '';
          })
          .join(' ');

        const full = `${sec.title} ${blockTexts}`.toLowerCase();
        if (full.includes(q)) {
          const idx = blockTexts.toLowerCase().indexOf(q);
          const rawSnippet =
            idx >= 0
              ? blockTexts.slice(Math.max(0, idx - 30), idx + 90)
              : blockTexts.slice(0, 110);
          results.push({
            chapterId: ch.id,
            chapterNum: `Chapter ${ch.number} · ${ch.title}`,
            sectionId: sec.id,
            title: sec.title,
            snippet: rawSnippet.replace(/\s+/g, ' ').trim() + '…',
          });
        }
      }
    }
    return results.slice(0, 20);
  }, [chapters, query]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="教本内検索"
      onClick={onClose}
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="キーワード検索（例: microVM, Hooks, OAuth, LTM, Cedar, Subagents）"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="閉じる"
          >
            <X size={18} />
          </button>
        </div>

        <div className="search-results">
          {hits.length === 0 ? (
            <div className="search-empty">
              「{query}」に一致する項目が見つかりませんでした。
            </div>
          ) : (
            hits.map((hit, idx) => (
              <button
                key={`${hit.chapterId}-${hit.sectionId ?? 'root'}-${idx}`}
                type="button"
                className="search-result-btn"
                onClick={() => {
                  onNavigate(hit.chapterId, hit.sectionId);
                  onClose();
                }}
              >
                <span className="search-result-ch">{hit.chapterNum}</span>
                <span className="search-result-title">{hit.title}</span>
                <span className="search-result-snippet">{hit.snippet}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
