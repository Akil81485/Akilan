import React, { useEffect, useRef } from 'react';
import { useWindowManager } from '../context/WindowManager';
import { PROFILE, PRIMARY_DESKTOP_SECTIONS, SectionId } from '../data/portfolioData';
import { FolderIcon } from './WinIcons';

export const StartMenu: React.FC = () => {
  const { startMenuOpen, setStartMenuOpen, setSearchOpen, openSection, recentSections } = useWindowManager();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setStartMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStartMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [startMenuOpen, setStartMenuOpen]);

  if (!startMenuOpen) return null;

  const pinned: { id: SectionId; label: string; variant: 'about' | 'work' | 'projects' | 'skills' | 'contact' | 'plain' }[] = [
    ...PRIMARY_DESKTOP_SECTIONS.map((s) => ({
      id: s.id as SectionId,
      label: s.label,
      variant: s.id.toLowerCase() as 'about' | 'work' | 'projects' | 'skills' | 'contact',
    })),
    { id: 'Social Media', label: 'Social Media', variant: 'plain' },
  ];

  return (
    <div
      ref={menuRef}
      className="win-start-menu"
      role="dialog"
      aria-label="Start Menu"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="start-search-trigger"
        onClick={() => {
          setStartMenuOpen(false);
          setSearchOpen(true);
        }}
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11 11l3.2 3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span>Search sections, projects, and technologies…</span>
      </button>

      <div className="start-section-head">
        <span>Pinned</span>
      </div>
      <div className="start-pinned-grid">
        {pinned.map((item) => (
          <button
            key={item.id}
            type="button"
            className="start-tile"
            onClick={() => openSection(item.id)}
          >
            <FolderIcon variant={item.variant} size={32} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="start-section-head">
        <span>Recently Opened</span>
      </div>
      <div className="start-recent-list">
        {recentSections.map((sec) => (
          <button
            key={sec}
            type="button"
            className="start-recent-item"
            onClick={() => openSection(sec)}
          >
            <FolderIcon
              variant={
                sec === 'Social Media'
                  ? 'plain'
                  : (sec.toLowerCase() as 'about' | 'work' | 'projects' | 'skills' | 'contact')
              }
              size={22}
            />
            <div>
              <strong>{sec}</strong>
              <span>Portfolio Section</span>
            </div>
          </button>
        ))}
      </div>

      <div className="start-footer">
        <div className="start-user">
          <img
            src={`${import.meta.env.BASE_URL}assets/akilan-photo.webp`}
            alt={PROFILE.name}
            width={28}
            height={28}
            className="start-avatar"
          />
          <span>{PROFILE.name}</span>
        </div>
        <button
          type="button"
          className="start-power-btn"
          title="Close Start Menu"
          aria-label="Close Start Menu"
          onClick={() => setStartMenuOpen(false)}
        >
          ⏻
        </button>
      </div>
    </div>
  );
};
