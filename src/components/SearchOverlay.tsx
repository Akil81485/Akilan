import React, { useEffect, useMemo, useRef } from 'react';
import { useWindowManager } from '../context/WindowManager';
import { PROJECTS, SKILL_CATEGORIES, SOCIAL_LINKS, SectionId } from '../data/portfolioData';
import { FolderIcon, SocialBrandIcon } from './WinIcons';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  kind: 'section' | 'project' | 'skill' | 'social';
  sectionId?: SectionId;
  projectId?: string;
  url?: string;
  brand?: 'linkedin' | 'github' | 'instagram' | 'x' | 'reddit' | 'discord' | 'steam';
}

export const SearchOverlay: React.FC = () => {
  const { searchOpen, setSearchOpen, searchQuery, setSearchQuery, openSection, openProjectDetail } = useWindowManager();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    inputRef.current?.focus();
    const handleOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [searchOpen, setSearchOpen]);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const sections: SearchEntry[] = (['About', 'Work', 'Projects', 'Skills', 'Contact', 'Social Media'] as SectionId[]).map(
      (s) => ({
        id: `sec-${s}`,
        title: s,
        subtitle: 'Portfolio Section',
        kind: 'section',
        sectionId: s,
      }),
    );
    const projects: SearchEntry[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      title: p.name,
      subtitle: `${p.tagline} · ${p.technologies.join(', ')}`,
      kind: 'project',
      projectId: p.id,
    }));
    const skills: SearchEntry[] = SKILL_CATEGORIES.flatMap((cat) =>
      cat.items
        .filter((i) => i.verified)
        .map((i) => ({
          id: `skill-${cat.id}-${i.name}`,
          title: i.name,
          subtitle: `${cat.title} · ${i.context}`,
          kind: 'skill',
          sectionId: 'Skills' as SectionId,
        })),
    );
    const socials: SearchEntry[] = SOCIAL_LINKS.map((s) => ({
      id: `soc-${s.id}`,
      title: s.name,
      subtitle: s.subtitle,
      kind: 'social',
      url: s.url,
      brand: s.iconKey,
    }));
    return [...sections, ...projects, ...skills, ...socials];
  }, []);

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 10);
    return allEntries.filter(
      (e) => e.title.toLowerCase().includes(q) || e.subtitle.toLowerCase().includes(q),
    );
  }, [allEntries, searchQuery]);

  if (!searchOpen) return null;

  const activate = (entry: SearchEntry) => {
    setSearchOpen(false);
    setSearchQuery('');
    if (entry.kind === 'project' && entry.projectId) {
      openProjectDetail(entry.projectId);
    } else if (entry.kind === 'social' && entry.url) {
      window.open(entry.url, '_blank', 'noopener,noreferrer');
    } else if (entry.sectionId) {
      openSection(entry.sectionId);
    }
  };

  return (
    <div
      ref={panelRef}
      className="win-search-panel"
      role="dialog"
      aria-label="Desktop Search"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="search-panel-bar">
        <label htmlFor="desktop-search-input" className="sr-only">
          Search portfolio
        </label>
        <input
          ref={inputRef}
          id="desktop-search-input"
          type="search"
          className="search-panel-input"
          placeholder="Type to search About, Projects, Skills, Flask, Python…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results.length > 0) {
              activate(results[0]);
            }
          }}
          autoComplete="off"
        />
      </div>

      <div className="search-results-list">
        {results.length === 0 ? (
          <div className="search-empty">No matching sections, projects, or technologies found for &ldquo;{searchQuery}&rdquo;.</div>
        ) : (
          results.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className="search-result-row"
              onClick={() => activate(entry)}
            >
              {entry.kind === 'social' && entry.brand ? (
                <SocialBrandIcon brand={entry.brand} size={26} />
              ) : (
                <FolderIcon
                  variant={
                    entry.sectionId && entry.sectionId !== 'Social Media'
                      ? (entry.sectionId.toLowerCase() as 'about' | 'work' | 'projects' | 'skills' | 'contact')
                      : 'projects'
                  }
                  size={26}
                />
              )}
              <div className="search-result-meta">
                <strong>{entry.title}</strong>
                <span>{entry.subtitle}</span>
              </div>
              <span className="search-result-badge">{entry.kind}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
