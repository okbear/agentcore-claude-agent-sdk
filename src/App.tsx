import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BOOK_CHAPTERS } from './data/bookData';
import type { FontSize, ThemeMode } from './types/book';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HomeView } from './components/HomeView';
import { ChapterView } from './components/ChapterView';
import { TableOfContents } from './components/TableOfContents';
import { SearchModal } from './components/SearchModal';

const STORAGE_KEYS = {
  theme: 'agentcore_book_theme',
  fontSize: 'agentcore_book_font_size',
  completed: 'agentcore_book_completed',
  lastChapter: 'agentcore_book_last_chapter',
};

function getChapterIdFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/chapter\/([^/]+)\/?$/);
  if (!match) return null;
  const candidate = decodeURIComponent(match[1]);
  return BOOK_CHAPTERS.some((c) => c.id === candidate) ? candidate : null;
}

export const App: React.FC = () => {
  const [activeChapterId, setActiveChapterId] = useState<string | null>(() =>
    getChapterIdFromPath(window.location.pathname)
  );

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'sepia' || saved === 'dark') return saved;
    return 'light';
  });

  const [fontSize, setFontSize] = useState<FontSize>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.fontSize);
    if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    return 'md';
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.completed);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [lastChapterId, setLastChapterId] = useState<string | null>(() =>
    localStorage.getItem(STORAGE_KEYS.lastChapter)
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-size', fontSize);
    localStorage.setItem(STORAGE_KEYS.fontSize, fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completedIds));
  }, [completedIds]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveChapterId(getChapterIdFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeIndex = useMemo(
    () => BOOK_CHAPTERS.findIndex((c) => c.id === activeChapterId),
    [activeChapterId]
  );

  const activeChapter = activeIndex >= 0 ? BOOK_CHAPTERS[activeIndex] : null;
  const prevChapter = activeIndex > 0 ? BOOK_CHAPTERS[activeIndex - 1] : null;
  const nextChapter =
    activeIndex >= 0 && activeIndex < BOOK_CHAPTERS.length - 1
      ? BOOK_CHAPTERS[activeIndex + 1]
      : null;

  useEffect(() => {
    if (activeChapter) {
      document.title = `Ch.${activeChapter.number} ${activeChapter.title} | Claude Agent SDK × AWS AgentCore 教本`;
    } else {
      document.title = 'Claude Agent SDK × AWS AgentCore 実践設計教本';
    }
  }, [activeChapter]);

  const navigateHome = useCallback(() => {
    setActiveChapterId(null);
    window.history.pushState({}, '', '/');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateChapter = useCallback((chapterId: string, sectionId?: string) => {
    setActiveChapterId(chapterId);
    setLastChapterId(chapterId);
    localStorage.setItem(STORAGE_KEYS.lastChapter, chapterId);
    const url = `/chapter/${encodeURIComponent(chapterId)}${
      sectionId ? `#${sectionId}` : ''
    }`;
    window.history.pushState({}, '', url);

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const toggleComplete = useCallback((chapterId: string) => {
    setCompletedIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  }, []);

  return (
    <>
      <Header
        theme={theme}
        onThemeChange={setTheme}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        completedCount={completedIds.length}
        totalCount={BOOK_CHAPTERS.length}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onGoHome={navigateHome}
      />

      <div className="app-shell">
        <Sidebar
          chapters={BOOK_CHAPTERS}
          activeChapterId={activeChapterId}
          completedIds={completedIds}
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
          onSelectHome={navigateHome}
          onSelectChapter={(id) => navigateChapter(id)}
        />

        <main className="main-area">
          {activeChapter ? (
            <ChapterView
              key={activeChapter.id}
              chapter={activeChapter}
              prevChapter={prevChapter}
              nextChapter={nextChapter}
              isCompleted={completedIds.includes(activeChapter.id)}
              onToggleComplete={toggleComplete}
              onSelectChapter={(id) => navigateChapter(id)}
            />
          ) : (
            <HomeView
              chapters={BOOK_CHAPTERS}
              completedIds={completedIds}
              lastChapterId={lastChapterId}
              onSelectChapter={(id) => navigateChapter(id)}
            />
          )}
        </main>

        {activeChapter && <TableOfContents sections={activeChapter.sections} />}
      </div>

      <SearchModal
        isOpen={searchOpen}
        chapters={BOOK_CHAPTERS}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateChapter}
      />
    </>
  );
};

export default App;
