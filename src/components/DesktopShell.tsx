import React, { useEffect, useState } from 'react';
import { useWindowManager } from '../context/WindowManager';
import { PRIMARY_DESKTOP_SECTIONS, PROJECTS, SOCIAL_LINKS, SectionId } from '../data/portfolioData';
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
import { BrowserEdgeIcon, FolderIcon, SocialBrandIcon, ThisPCIcon, VSCodeIcon } from './WinIcons';
import { WindowFrame } from './WindowFrame';

export const DesktopShell: React.FC = () => {
  const {
    windows,
    activeWindowId,
    setSelectedDesktopIcon,
    openSection,
    openAppWindow,
    closeWindow,
    refreshExplorer,
    closeTransientMenus,
  } = useWindowManager();

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [selectedShortcutId, setSelectedShortcutId] = useState<string | null>(null);

  const desktopShortcuts = [
    {
      id: 'this-pc',
      label: 'This PC',
      icon: <ThisPCIcon size={42} />,
      open: () => openAppWindow('explorer'),
    },
    ...PRIMARY_DESKTOP_SECTIONS.map((section) => ({
      id: section.id.toLowerCase(),
      label: section.label,
      section: section.id as SectionId,
      icon: (
        <FolderIcon
          variant={section.id.toLowerCase() as 'about' | 'work' | 'projects' | 'skills' | 'contact'}
          size={42}
        />
      ),
      open: () => openSection(section.id as SectionId),
    })),
    ...SOCIAL_LINKS.filter((link) => link.id === 'github' || link.id === 'linkedin').map((link) => ({
      id: link.id,
      label: link.name,
      icon: <SocialBrandIcon brand={link.iconKey} size={40} />,
      open: () => window.open(link.url, '_blank', 'noopener,noreferrer'),
    })),
  ];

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
        {/* Windows-style desktop shortcuts: single click selects, double click launches. */}
        <div className="desktop-icon-column" aria-label="Desktop shortcuts">
          {desktopShortcuts.map((shortcut) => (
            <button
              key={shortcut.id}
              type="button"
              className={`desktop-icon-btn ${selectedShortcutId === shortcut.id ? 'is-selected' : ''}`}
              aria-label={`Open ${shortcut.label}`}
              aria-pressed={selectedShortcutId === shortcut.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedShortcutId(shortcut.id);
                if ('section' in shortcut && shortcut.section) setSelectedDesktopIcon(shortcut.section as Exclude<SectionId, 'Social Media'>);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                shortcut.open();
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  shortcut.open();
                }
              }}
            >
              {shortcut.icon}
              <span className="desktop-icon-label">{shortcut.label}</span>
            </button>
          ))}
        </div>

        {/* Original portrait remains part of the desktop wallpaper composition. */}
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

