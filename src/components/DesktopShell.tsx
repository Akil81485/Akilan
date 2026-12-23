import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useWindowManager } from '../context/WindowManager';
import { DESKTOP_SHORTCUTS, DesktopShortcutItem, PROFILE, PROJECTS } from '../data/portfolioData';
import { BrowserAppView, VSCodeAppView } from './ExtraAppWindows';
import { FileExplorerContent } from './FileExplorer';
import { CertificationsView, RecycleBinView, ResearchView, ResumeView, SettingsView } from './NewViews';
import { SearchOverlay } from './SearchOverlay';
import { AboutView, ContactView, ProjectDetailView, ProjectsListView, SkillsView, WorkView } from './SectionViews';
import { StartMenu } from './StartMenu';
import { Taskbar } from './Taskbar';
import { BrowserEdgeIcon, FolderIcon, ThisPCIcon, VSCodeIcon, WinStartIcon } from './WinIcons';
import { WindowFrame } from './WindowFrame';

const renderShortcutIcon = (kind: DesktopShortcutItem['iconKind'], size: number) => {
  switch (kind) {
    case 'this-pc': return <ThisPCIcon size={size} />;
    case 'about': return <FolderIcon variant="about" size={size} />;
    case 'work': return <FolderIcon variant="work" size={size} />;
    case 'skills': return <FolderIcon variant="skills" size={size} />;
    case 'projects': return <FolderIcon variant="projects" size={size} />;
    case 'research': return <FolderIcon variant="plain" size={size} />;
    case 'certifications': return <FolderIcon variant="skills" size={size} />;
    case 'github': return <FolderIcon variant="social" size={size} />;
    case 'linkedin': return <FolderIcon variant="contact" size={size} />;
    case 'resume': return <FolderIcon variant="work" size={size} />;
    case 'contact': return <FolderIcon variant="contact" size={size} />;
    case 'recycle-bin': return <FolderIcon variant="plain" size={size} />;
    default: return <FolderIcon variant="plain" size={size} />;
  }
};

export const DesktopShell: React.FC = () => {
  const { windows, activeWindowId, openSection, openAppWindow, refreshExplorer, closeTransientMenus, iconSize, setIconSize, showDesktopIcons, setShowDesktopIcons, wallpaperAccent, powerState, setPowerState, desktopRefreshKey, refreshDesktop, addNotification } = useWindowManager();
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [ctxSubmenu, setCtxSubmenu] = useState<'view' | 'sort' | 'new' | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(DESKTOP_SHORTCUTS[0]?.id || null);
  const [sortBy, setSortBy] = useState<'default' | 'name'>('default');
  const [offsets, setOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const dragRef = useRef<{ id: string; startX: number; startY: number; origX: number; origY: number; moved: boolean } | null>(null);
  const shortcuts = useMemo(() => {
    const list = [...DESKTOP_SHORTCUTS];
    if (sortBy === 'name') list.sort((a, b) => a.label.localeCompare(b.label));
    return list;
  }, [sortBy, desktopRefreshKey]);
  const launchShortcut = (item: DesktopShortcutItem) => {
    if (item.actionType === 'external' && item.href) { window.open(item.href, '_blank', 'noopener,noreferrer'); return; }
    if (item.sectionId) openSection(item.sectionId);
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) d.moved = true;
      if (d.moved) setOffsets((prev) => ({ ...prev, [d.id]: { x: d.origX + dx, y: d.origY + dy } }));
    };
    const onUp = () => { dragRef.current = null; };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
  }, []);
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') { setContextMenu(null); setCtxSubmenu(null); closeTransientMenus(); return; }
      if (activeWindowId || !showDesktopIcons) return;
      const idx = shortcuts.findIndex((s) => s.id === selectedId);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); setSelectedId(shortcuts[(idx + 1) % shortcuts.length].id); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); setSelectedId(shortcuts[(idx - 1 + shortcuts.length) % shortcuts.length].id); }
      else if (e.key === 'Enter' && idx >= 0) { e.preventDefault(); launchShortcut(shortcuts[idx]); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeWindowId, showDesktopIcons, shortcuts, selectedId, closeTransientMenus]);

  const renderWindowBody = (kind: string, projectId?: string) => {
    switch (kind) {
      case 'explorer': return <FileExplorerContent />;
      case 'about': return <AboutView />;
      case 'work': return <WorkView />;
      case 'projects': return <ProjectsListView />;
      case 'skills': return <SkillsView />;
      case 'contact': return <ContactView />;
      case 'research': return <ResearchView />;
      case 'certifications': return <CertificationsView />;
      case 'resume': return <ResumeView />;
      case 'recycle-bin': return <RecycleBinView />;
      case 'settings': return <SettingsView />;
      case 'browser': return <BrowserAppView />;
      case 'vscode': return <VSCodeAppView />;
      case 'project-detail': { const p = PROJECTS.find((item) => item.id === projectId); return p ? <ProjectDetailView project={p} /> : <ProjectsListView />; }
      default: return <AboutView />;
    }
  };
  const renderWindowIcon = (kind: string) => {
    switch (kind) {
      case 'explorer': return <ThisPCIcon size={16} />;
      case 'about': return <FolderIcon variant="about" size={16} />;
      case 'work': case 'resume': return <FolderIcon variant="work" size={16} />;
      case 'projects': case 'project-detail': return <FolderIcon variant="projects" size={16} />;
      case 'skills': case 'certifications': return <FolderIcon variant="skills" size={16} />;
      case 'contact': return <FolderIcon variant="contact" size={16} />;
      case 'browser': return <BrowserEdgeIcon size={16} />;
      case 'vscode': return <VSCodeIcon size={16} />;
      case 'recycle-bin': return <FolderIcon variant="plain" size={16} />;
      default: return <FolderIcon variant="plain" size={16} />;
    }
  };

  const iconPx = iconSize === 'large' ? 42 : iconSize === 'small' ? 26 : 34;
  return (
    <div className="desktop-shell" data-accent={wallpaperAccent} onClick={() => { setContextMenu(null); setCtxSubmenu(null); closeTransientMenus(); }} onContextMenu={(e) => { e.preventDefault(); closeTransientMenus(); setCtxSubmenu(null); setContextMenu({ x: Math.min(e.clientX, window.innerWidth - 240), y: Math.min(e.clientY, window.innerHeight - 290) }); }}>
      <div className="desktop-wallpaper-glow" aria-hidden="true" />
        <div className="desktop-wallpaper-rings" aria-hidden="true">
          <span className="desktop-ring desktop-ring-1" />
          <span className="desktop-ring desktop-ring-2" />
          <span className="desktop-ring desktop-ring-3" />
          <span className="desktop-ring desktop-ring-4" />
        </div>
      <div className="desktop-portrait-stage" aria-hidden="true"><img src="./assets/akilan-cutout.webp" alt="Akilan K." className="desktop-portrait-img" /></div>
      {showDesktopIcons && (
        <div className={`desktop-icons-grid is-${iconSize}`} role="grid" aria-label="Desktop Shortcuts">
          {shortcuts.map((item) => {
            const off = offsets[item.id] || { x: 0, y: 0 };
            return (
              <button key={item.id} type="button" className={`desktop-shortcut ${selectedId === item.id ? 'is-selected' : ''}`} style={{ transform: `translate(${off.x}px, ${off.y}px)` }} onClick={(e) => { e.stopPropagation(); setSelectedId(item.id); setContextMenu(null); }} onDoubleClick={(e) => { e.stopPropagation(); launchShortcut(item); }} onPointerDown={(e) => { if (e.button !== 0) return; const cur = offsets[item.id] || { x: 0, y: 0 }; dragRef.current = { id: item.id, startX: e.clientX, startY: e.clientY, origX: cur.x, origY: cur.y, moved: false }; }}>
                <span className="desktop-shortcut-icon">{renderShortcutIcon(item.iconKind, iconPx)}</span>
                <span className="desktop-shortcut-label">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="mobile-os-launcher" aria-label="Mobile OS Launcher">
        <div className="mobile-os-header">
          <div className="mobile-os-brand"><span className="mobile-os-avatar">AK</span><div><strong>{PROFILE.name}</strong><span>AKILAN OS 11</span></div></div>
          <button type="button" className="mobile-os-search" onClick={(e) => { e.stopPropagation(); openAppWindow('settings'); }} aria-label="Settings"><WinStartIcon size={18} /></button>
        </div>
        <div className="mobile-os-grid">
          {shortcuts.map((item) => (<button key={item.id} type="button" className="mobile-os-tile" onClick={() => launchShortcut(item)}><span className="mobile-os-tile-icon">{renderShortcutIcon(item.iconKind, 28)}</span><span className="mobile-os-tile-label">{item.label}</span></button>))}
        </div>
      </div>
      {contextMenu && (
        <div className="win-context-menu" role="menu" style={{ left: contextMenu.x, top: contextMenu.y }} onClick={(e) => e.stopPropagation()}>
          <div className="ctx-item-wrap" onMouseEnter={() => setCtxSubmenu('view')}>
            <button type="button" className="ctx-item" onClick={() => setCtxSubmenu(ctxSubmenu === 'view' ? null : 'view')}><span>View</span><span>&rsaquo;</span></button>
            {ctxSubmenu === 'view' && (<div className="ctx-submenu">
              <button type="button" className={`ctx-item ${iconSize === 'large' ? 'is-checked' : ''}`} onClick={() => { setIconSize('large'); setContextMenu(null); }}>Large icons</button>
              <button type="button" className={`ctx-item ${iconSize === 'medium' ? 'is-checked' : ''}`} onClick={() => { setIconSize('medium'); setContextMenu(null); }}>Medium icons</button>
              <button type="button" className={`ctx-item ${iconSize === 'small' ? 'is-checked' : ''}`} onClick={() => { setIconSize('small'); setContextMenu(null); }}>Small icons</button>
              <div className="ctx-divider" />
              <button type="button" className={`ctx-item ${showDesktopIcons ? 'is-checked' : ''}`} onClick={() => { setShowDesktopIcons(!showDesktopIcons); setContextMenu(null); }}>Show desktop icons</button>
            </div>)}
          </div>

          <div className="ctx-item-wrap" onMouseEnter={() => setCtxSubmenu('sort')}>
            <button type="button" className="ctx-item" onClick={() => setCtxSubmenu(ctxSubmenu === 'sort' ? null : 'sort')}><span>Sort by</span><span>&rsaquo;</span></button>
            {ctxSubmenu === 'sort' && (<div className="ctx-submenu">
              <button type="button" className={`ctx-item ${sortBy === 'name' ? 'is-checked' : ''}`} onClick={() => { setSortBy('name'); setOffsets({}); setContextMenu(null); }}>Name</button>
              <button type="button" className={`ctx-item ${sortBy === 'default' ? 'is-checked' : ''}`} onClick={() => { setSortBy('default'); setOffsets({}); setContextMenu(null); }}>Item type</button>
            </div>)}
          </div>
          <button type="button" className="ctx-item" onClick={() => { setOffsets({}); refreshDesktop(); refreshExplorer(); setContextMenu(null); }}>Refresh</button>
          <div className="ctx-divider" />
          <div className="ctx-item-wrap" onMouseEnter={() => setCtxSubmenu('new')}>
            <button type="button" className="ctx-item" onClick={() => setCtxSubmenu(ctxSubmenu === 'new' ? null : 'new')}><span>New</span><span>&rsaquo;</span></button>
            {ctxSubmenu === 'new' && (<div className="ctx-submenu">
              <button type="button" className="ctx-item" onClick={() => { addNotification('Desktop', 'New Folder created in virtual workspace.'); setContextMenu(null); }}>Folder</button>
              <button type="button" className="ctx-item" onClick={() => { openSection('Contact'); setContextMenu(null); }}>Quick Note</button>
            </div>)}
          </div>
          <div className="ctx-divider" />
          <button type="button" className="ctx-item" onClick={() => { openAppWindow('settings'); setContextMenu(null); }}>Display settings</button>
          <button type="button" className="ctx-item" onClick={() => { openAppWindow('settings'); setContextMenu(null); }}>Personalize</button>
        </div>
      )}
      {windows.map((win) => (
        <WindowFrame key={win.id} win={win} icon={renderWindowIcon(win.kind)} variant={win.kind === 'explorer' ? 'explorer' : 'app'}>
          {renderWindowBody(win.kind, win.projectId)}
        </WindowFrame>
      ))}
      <StartMenu />
      <SearchOverlay />
      <Taskbar />
      {powerState === 'locked' && (
        <div className="win-lock-screen" role="dialog" aria-label="Lock Screen" onClick={() => setPowerState('active')}>
          <div className="win-lock-card">
            <div className="win-lock-avatar">AK</div>
            <h2>{PROFILE.name}</h2>
            <p>Click anywhere to unlock AKILAN OS</p>
          </div>
        </div>
      )}
    </div>
  );
};
