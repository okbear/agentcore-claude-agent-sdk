import React from 'react';
import {
  BookOpen,
  Coffee,
  Menu,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import type { FontSize, ThemeMode } from '../types/book';

interface HeaderProps {
  theme: ThemeMode;
  onThemeChange: (t: ThemeMode) => void;
  fontSize: FontSize;
  onFontSizeChange: (s: FontSize) => void;
  completedCount: number;
  totalCount: number;
  onOpenSearch: () => void;
  onToggleMenu: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onThemeChange,
  fontSize,
  onFontSizeChange,
  completedCount,
  totalCount,
  onOpenSearch,
  onToggleMenu,
  onGoHome,
}) => {
  return (
    <header className="site-header">
      <div className="header-left">
        <button
          type="button"
          className="icon-btn menu-btn"
          onClick={onToggleMenu}
          aria-label="目次を開く"
        >
          <Menu size={20} />
        </button>
        <button
          type="button"
          className="brand-btn"
          onClick={onGoHome}
          aria-label="トップページに戻る"
        >
          <span className="brand-mark" aria-hidden="true">
            <BookOpen size={15} />
          </span>
          <span className="brand-title">Claude Agent SDK × AgentCore 教本</span>
        </button>
      </div>

      <div className="header-right">
        <button
          type="button"
          className="search-trigger"
          onClick={onOpenSearch}
          aria-label="キーワード検索"
        >
          <Search size={15} />
          <span className="search-label">検索</span>
          <kbd className="kbd-hint">⌘K</kbd>
        </button>

        <span className="progress-chip" title="読了した章の数">
          読了 {completedCount}/{totalCount}
        </span>

        <div className="segmented-control" role="group" aria-label="文字サイズ">
          {(['sm', 'md', 'lg'] as FontSize[]).map((sz) => (
            <button
              key={sz}
              type="button"
              className={`segmented-btn ${fontSize === sz ? 'active' : ''}`}
              onClick={() => onFontSizeChange(sz)}
              title={sz === 'sm' ? '文字を小さく' : sz === 'md' ? '標準の文字サイズ' : '文字を大きく'}
            >
              {sz === 'sm' ? '小' : sz === 'md' ? '中' : '大'}
            </button>
          ))}
        </div>

        <div className="segmented-control" role="group" aria-label="カラーテーマ">
          <button
            type="button"
            className={`segmented-btn ${theme === 'light' ? 'active' : ''}`}
            onClick={() => onThemeChange('light')}
            aria-label="ライトテーマ"
            title="ライト"
          >
            <Sun size={14} />
          </button>
          <button
            type="button"
            className={`segmented-btn ${theme === 'sepia' ? 'active' : ''}`}
            onClick={() => onThemeChange('sepia')}
            aria-label="セピア（読書モード）"
            title="セピア（読書モード）"
          >
            <Coffee size={14} />
          </button>
          <button
            type="button"
            className={`segmented-btn ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => onThemeChange('dark')}
            aria-label="ダークテーマ"
            title="ダーク"
          >
            <Moon size={14} />
          </button>
        </div>
      </div>
    </header>
  );
};
