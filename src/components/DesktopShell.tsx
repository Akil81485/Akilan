import React, { useEffect, useState } from 'react';
import { useWindowManager } from '../context/WindowManager';
import { PRIMARY_DESKTOP_SECTIONS, PROFILE, PROJECTS } from '../data/portfolioData';
import { BrowserAppView, VSCodeAppView } from './ExtraAppWindows';
import { FileExplorerContent } from './FileExplorer';
import { SearchOverlay } from './SearchOverlay';
import {
  AboutView,
  ContactView,
  ProjectDetailView,
  ProjectsListView,
  SkillsView,
  WorkView,
} from './SectionViews';
import { StartMenu } from './StartMenu';
import { Taskbar } from './Taskbar';
import { BrowserEdgeIcon, FolderIcon, VSCodeIcon } from './WinIcons';
import { WindowFrame } from './WindowFrame';

export const DesktopShell: React.FC = () => {
  const {
    windows,
    activeWindowId,
    selectedDesktopIcon,
    setSelectedDesktopIcon,
    openSection,
    openAppWindow,
    closeWindow,
    refreshExplorer,
    closeTransientMenus,
  } = useWindowManager();

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const closeCtx = () => setContextMenu(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContextMenu(null);
        closeTransientMenus();
      }
    };
    document.addEventListener('click', closeCtx);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', closeCtx);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [closeTransientMenus]);

  const handleDesktopContext = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('input, textarea')) return;
    e.preventDefault();
    const x = Math.min(e.clientX, window.innerWidth - 200);
    const y = Math.min(e.clientY, window.innerHeight - 180);
    setContextMenu({ x, y });
  };

  const handleIconKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % PRIMARY_DESKTOP_SECTIONS.length;
      const nextEl = document.querySelector<HTMLButtonElement>(`[data-desktop-idx="${next}"]`);
      nextEl?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + PRIMARY_DESKTOP_SECTIONS.length) % PRIMARY_DESKTOP_SECTIONS.length;
      const prevEl = document.querySelector<HTMLButtonElement>(`[data-desktop-idx="${prev}"]`);
      prevEl?.focus();
    }
  };

  const renderWindowBody = (winId: string, kind: string, projectId?: string) => {
    switch (kind) {
      case 'explorer':
        return <FileExplorerContent />;
      case 'about':
        return <AboutView />;
      case 'work':
        return <WorkView />;
      case 'projects':
        return <ProjectsListView />;
      case 'skills':
        return <SkillsView />;
      case 'contact':
        return <ContactView />;
      case 'browser':
        return <BrowserAppView />;
      case 'vscode':
        return <VSCodeAppView />;
      case 'project-detail': {
        const proj = PROJECTS.find((p) => p.id === projectId);
        return proj ? <ProjectDetailView project={proj} /> : null;
      }
      default:
        return <div className="section-doc">Window {winId}</div>;
    }
  };

  const getWindowIcon = (kind: string) => {
    switch (kind) {
      case 'about':
        return <FolderIcon variant="about" size={16} />;
      case 'work':
        return <FolderIcon variant="work" size={16} />;
      case 'projects':
      case 'project-detail':
        return <FolderIcon variant="projects" size={16} />;
      case 'skills':
        return <FolderIcon variant="skills" size={16} />;
      case 'contact':
        return <FolderIcon variant="contact" size={16} />;
      case 'browser':
        return <BrowserEdgeIcon size={16} />;
      case 'vscode':
        return <VSCodeIcon size={16} />;
      default:
        return <FolderIcon variant="plain" size={16} />;
    }
  };

  return (
    <div
      className="win-desktop-root"
      onClick={() => {
        closeTransientMenus();
        setContextMenu(null);
      }}
      onContextMenu={handleDesktopContext}
    >
      {/* Windows 11 Blue Abstract Bloom Wallpaper */}
      <div className="win-wallpaper" aria-hidden="true">
        <div className="win-bloom-glow" />
        <svg className="win-bloom-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="petal-1" cx="62%" cy="44%" r="48%">
              <stop offset="0%" stopColor="#3BB2FF" stopOpacity="0.88" />
              <stop offset="46%" stopColor="#0E55C9" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#031438" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="arc-glow" x1="20%" y1="10%" x2="90%" y2="85%">
              <stop offset="0%" stopColor="#7AD8FF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#1E88FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#051D4D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="920" cy="400" rx="500" ry="370" fill="url(#petal-1)" />
          <circle cx="950" cy="410" r="345" fill="none" stroke="url(#arc-glow)" strokeWidth="2.4" opacity="0.85" />
          <circle cx="970" cy="450" r="245" fill="none" stroke="url(#arc-glow)" strokeWidth="2" opacity="0.6" />
          <path
            d="M0 735 Q 420 695 820 715 T 1440 705"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.6"
            opacity="0.4"
          />
        </svg>
        <div className="win-desk-surface" />
      </div>

      {/* Main Desktop Canvas */}
      <main className="win-desktop-stage" id="desktop-main">
        {/* Top-left Hero Typography + Domain Tiles + Tagline */}
        <section className="hero-column" aria-label="Introduction">
          <header className="hero-intro">
            <div className="hero-kicker">
              <span className="hero-accent-bar" aria-hidden="true" />
              <span>{PROFILE.greeting}</span>
            </div>
            <h1 className="hero-name">
              {PROFILE.firstName} <span className="hero-accent-letter">{PROFILE.lastInitial}</span>
            </h1>
            <p className="hero-role">{PROFILE.headline}</p>
            <span className="hero-role-underline" aria-hidden="true" />
          </header>

          <div className="domain-tiles" role="group" aria-label="Core Engineering Domains">
            {[
              { id: 'cloud', label: 'Cloud', color: '#38BDF8', target: 'Skills' as const },
              { id: 'devops', label: 'DevOps', color: '#A78BFA', target: 'Skills' as const },
              { id: 'aiml', label: 'AI / ML', color: '#E879F9', target: 'Projects' as const },
              { id: 'dev', label: 'Development', color: '#FACC15', target: 'Projects' as const },
              { id: 'auto', label: 'Automation', color: '#4ADE80', target: 'Work' as const },
            ].map((dom) => (
              <button
                key={dom.id}
                type="button"
                className="domain-tile"
                onClick={(e) => {
                  e.stopPropagation();
                  openSection(dom.target);
                }}
              >
                <span className="domain-tile-ico" style={{ color: dom.color }} aria-hidden="true">
                  {dom.id === 'cloud' && (
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M8.5 20.5H20a4 4 0 0 0 .4-7.98A5.5 5.5 0 0 0 9.6 10.7a4.5 4.5 0 0 0-1.1 9.8Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
                    </svg>
                  )}
                  {dom.id === 'devops' && (
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M10.2 18c-2.3 0-4.2-1.8-4.2-4s1.9-4 4.2-4c2.8 0 4.8 8 7.6 8 2.3 0 4.2-1.8 4.2-4s-1.9-4-4.2-4c-2.8 0-4.8 8-7.6 8Z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {dom.id === 'aiml' && (
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M14 7v14M10.5 7.5a3 3 0 0 0-3 3c0 .6.2 1.1.5 1.6a3 3 0 0 0-1 2.4c0 1.4.9 2.6 2.2 2.9a2.8 2.8 0 0 0 4.8 2.1M17.5 7.5a3 3 0 0 1 3 3c0 .6-.2 1.1-.5 1.6a3 3 0 0 1 1 2.4c0 1.4-.9 2.6-2.2 2.9a2.8 2.8 0 0 1-4.8 2.1" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    </svg>
                  )}
                  {dom.id === 'dev' && (
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M10 9l-5 5 5 5M18 9l5 5-5 5M15.5 7l-3 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {dom.id === 'auto' && (
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M6 21h16M8 21v-5M13 21v-8M18 21V9M7 13l5-4 4 2.5 5-5.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className="domain-tile-label">{dom.label}</span>
              </button>
            ))}
          </div>

          <p className="hero-tagline">
            <span className="tagline-code" aria-hidden="true">&lt;/&gt;</span>{' '}
            <span>
              Building scalable solutions,
              <br />
              automating workflows, and exploring AI.
            </span>{' '}
            <span className="tagline-cursor" aria-hidden="true">|</span>
          </p>
        </section>

        {/* Desk Scene Props (Plant + Stacked Books + Pen Cup) */}
        <div className="desk-props-scene" aria-hidden="true">
          <svg className="desk-props-svg" viewBox="0 0 420 190" fill="none">
            <defs>
              <linearGradient id="pot-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
              <linearGradient id="book-g" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="65%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0B1324" />
              </linearGradient>
            </defs>
            {/* Soft contact shadows */}
            <ellipse cx="64" cy="176" rx="44" ry="8" fill="#020B1F" opacity="0.55" />
            <ellipse cx="215" cy="178" rx="98" ry="8" fill="#020B1F" opacity="0.6" />
            <ellipse cx="352" cy="176" rx="34" ry="7" fill="#020B1F" opacity="0.55" />

            {/* Potted Plant */}
            <path d="M62 110 C42 82, 24 72, 18 54 C38 56, 56 78, 63 108Z" fill="#22C55E" />
            <path d="M64 108 C60 72, 54 46, 62 24 C74 44, 74 74, 66 108Z" fill="#4ADE80" />
            <path d="M66 110 C82 78, 102 68, 112 46 C92 50, 74 76, 66 110Z" fill="#16A34A" />
            <path d="M60 112 C34 102, 16 106, 12 92 C32 88, 50 96, 61 112Z" fill="#15803D" />
            <path d="M67 112 C88 100, 106 100, 114 88 C96 86, 78 96, 67 112Z" fill="#22C55E" />
            <path d="M36 112 H92 L85 172 H43 Z" fill="url(#pot-g)" />
            <ellipse cx="64" cy="112" rx="28" ry="4.5" fill="#1E293B" />

            {/* Stacked Technical Books */}
            <g transform="translate(124, 62)">
              {/* Book 1 */}
              <rect x="6" y="0" width="166" height="27" rx="3" fill="url(#book-g)" stroke="#38BDF8" strokeOpacity="0.45" />
              <circle cx="24" cy="13.5" r="7" fill="#0284C7" opacity="0.25" />
              <text x="40" y="17.5" fill="#E2E8F0" fontSize="11.5" fontWeight="600" fontFamily="Segoe UI, sans-serif">Cloud Computing</text>
              {/* Book 2 */}
              <rect x="2" y="29" width="174" height="27" rx="3" fill="url(#book-g)" stroke="#A78BFA" strokeOpacity="0.4" />
              <circle cx="24" cy="42.5" r="7" fill="#7C3AED" opacity="0.25" />
              <text x="40" y="46.5" fill="#E2E8F0" fontSize="11.5" fontWeight="600" fontFamily="Segoe UI, sans-serif">DevOps</text>
              {/* Book 3 */}
              <rect x="4" y="58" width="170" height="27" rx="3" fill="url(#book-g)" stroke="#E879F9" strokeOpacity="0.4" />
              <circle cx="24" cy="71.5" r="7" fill="#C026D3" opacity="0.25" />
              <text x="40" y="75.5" fill="#E2E8F0" fontSize="11.5" fontWeight="600" fontFamily="Segoe UI, sans-serif">AI &amp; Machine Learning</text>
              {/* Book 4 */}
              <rect x="0" y="87" width="178" height="28" rx="3" fill="url(#book-g)" stroke="#60A5FA" strokeOpacity="0.4" />
              <circle cx="24" cy="101" r="7" fill="#2563EB" opacity="0.25" />
              <text x="40" y="105" fill="#E2E8F0" fontSize="11.5" fontWeight="600" fontFamily="Segoe UI, sans-serif">System Design</text>
            </g>

            {/* Pen Cup */}
            <g transform="translate(322, 90)">
              <rect x="12" y="0" width="5" height="36" rx="2" transform="rotate(-12 12 0)" fill="#38BDF8" />
              <rect x="24" y="-4" width="5" height="40" rx="2" transform="rotate(4 24 0)" fill="#E2E8F0" />
              <rect x="36" y="2" width="5" height="34" rx="2" transform="rotate(14 36 2)" fill="#94A3B8" />
              <rect x="8" y="24" width="44" height="60" rx="5" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
              <path d="M14 34v40M22 34v40M30 34v40M38 34v40M46 34v40" stroke="#1E293B" strokeWidth="2" />
            </g>
          </svg>
        </div>

        {/* Bottom-left Open Social Media Explorer CTA Pill */}
        <button
          type="button"
          className="open-social-cta"
          onClick={(e) => {
            e.stopPropagation();
            openSection('Social Media');
          }}
        >
          <span>Open Social Media Explorer</span>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M9.5 2.5H13.5V6.5M13.5 2.5L7 9M6.5 4H3.5A1.5 1.5 0 0 0 2 5.5V12.5A1.5 1.5 0 0 0 3.5 14H10.5A1.5 1.5 0 0 0 12 12.5V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Right-side Actual Portrait of Akilan K. */}
        <div className="hero-portrait-wrap">
          <img
            src={`${import.meta.env.BASE_URL}assets/Focused%20Laptop%20Workspace%20Portrait.png`}
            alt="Akilan K. working at his laptop"
            width={800}
            height={800}
            fetchPriority="high"
            decoding="async"
            className="hero-portrait"
          />
        </div>

        {/* Exactly Five Primary Desktop Icons on the Left */}
        <nav className="desktop-icon-column" aria-label="Primary Portfolio Desktop Icons">
          {PRIMARY_DESKTOP_SECTIONS.map((sec, idx) => {
            const variant = sec.id.toLowerCase() as 'about' | 'work' | 'projects' | 'skills' | 'contact';
            const isSelected = selectedDesktopIcon === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                data-desktop-idx={idx}
                className={`desktop-icon-btn ${isSelected ? 'is-selected' : ''}`}
                aria-label={`Open ${sec.label}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDesktopIcon(sec.id);
                  openSection(sec.id);
                }}
                onKeyDown={(e) => handleIconKeyDown(e, idx)}
              >
                <FolderIcon variant={variant} size={46} />
                <span className="desktop-icon-label">{sec.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Open Windows Layer */}
        <div className="windows-layer">
          {windows.map((win) => (
            <WindowFrame
              key={win.id}
              win={win}
              variant={win.kind === 'explorer' ? 'explorer' : 'app'}
              icon={getWindowIcon(win.kind)}
            >
              {renderWindowBody(win.id, win.kind, win.projectId)}
            </WindowFrame>
          ))}
        </div>
      </main>

      {/* Desktop Right-Click Context Menu */}
      {contextMenu && (
        <div
          className="win-context-menu"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          role="menu"
          aria-label="Desktop Context Menu"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setContextMenu(null);
              openAppWindow('explorer');
            }}
          >
            Open File Explorer
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setContextMenu(null);
              openSection('Projects');
            }}
          >
            View Projects
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setContextMenu(null);
              refreshExplorer();
            }}
          >
            Refresh Desktop
          </button>
          {activeWindowId && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setContextMenu(null);
                closeWindow(activeWindowId);
              }}
            >
              Close Active Window
            </button>
          )}
        </div>
      )}

      <StartMenu />
      <SearchOverlay />
      <Taskbar />
    </div>
  );
};

