import React, { useEffect, useState } from 'react';
import { useWindowManager } from '../context/WindowManager';
import { BrowserEdgeIcon, FolderIcon, SocialBrandIcon, VSCodeIcon, WinStartIcon } from './WinIcons';

const TaskbarClock: React.FC = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const timeStr = new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(now);

  const dateStr = new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).format(now);

  return (
    <div className="tray-clock" aria-label={`Local time ${timeStr}, ${dateStr}`}>
      <span className="tray-time">{timeStr}</span>
      <span className="tray-date">{dateStr}</span>
    </div>
  );
};

export const Taskbar: React.FC = () => {
  const {
    windows,
    activeWindowId,
    startMenuOpen,
    setStartMenuOpen,
    searchOpen,
    setSearchOpen,
    openAppWindow,
    toggleTaskbarWindow,
    focusWindow,
    notificationCenterOpen,
    toggleNotificationCenter,
    notifications,
    clearNotifications,
  } = useWindowManager();

  const explorerWin = windows.find((w) => w.id === 'explorer');
  const browserWin = windows.find((w) => w.id === 'browser');
  const vscodeWin = windows.find((w) => w.id === 'vscode');
  const extraWindows = windows.filter(
    (w) => w.isOpen && w.id !== 'explorer' && w.id !== 'browser' && w.id !== 'vscode',
  );

  return (
    <footer className="win-taskbar" role="navigation" aria-label="Windows 11 Taskbar">
      <div className="taskbar-left" aria-hidden="true">
        <span className="taskbar-brand-pill">AKILAN OS</span>
      </div>

      <div className="taskbar-center">
        <button
          type="button"
          className={`task-icon-btn ${startMenuOpen ? 'is-active' : ''}`}
          aria-label="Start Menu"
          aria-expanded={startMenuOpen}
          title="Start"
          onClick={(e) => {
            e.stopPropagation();
            setSearchOpen(false);
            setStartMenuOpen((prev) => !prev);
          }}
        >
          <WinStartIcon size={21} />
        </button>

        <button
          type="button"
          className={`task-search-pill ${searchOpen ? 'is-active' : ''}`}
          aria-label="Search portfolio"
          aria-expanded={searchOpen}
          onClick={(e) => {
            e.stopPropagation();
            setStartMenuOpen(false);
            setSearchOpen((prev) => !prev);
          }}
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
            <path d="M11 11l3.2 3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span>Search</span>
        </button>

        <button
          type="button"
          className={`task-icon-btn ${explorerWin?.isOpen && !explorerWin.isMinimized ? 'is-running' : ''} ${
            activeWindowId === 'explorer' ? 'is-focused' : ''
          }`}
          aria-label="File Explorer"
          title="File Explorer"
          onClick={() => toggleTaskbarWindow('explorer')}
        >
          <FolderIcon variant="plain" size={23} />
          {explorerWin?.isOpen && <span className="task-dot" aria-hidden="true" />}
        </button>

        <button
          type="button"
          className={`task-icon-btn ${browserWin?.isOpen && !browserWin.isMinimized ? 'is-running' : ''} ${
            activeWindowId === 'browser' ? 'is-focused' : ''
          }`}
          aria-label="Browser Shortcuts"
          title="Browser"
          onClick={() => (browserWin?.isOpen ? toggleTaskbarWindow('browser') : openAppWindow('browser'))}
        >
          <BrowserEdgeIcon size={22} />
          {browserWin?.isOpen && <span className="task-dot" aria-hidden="true" />}
        </button>

        <button
          type="button"
          className={`task-icon-btn ${vscodeWin?.isOpen && !vscodeWin.isMinimized ? 'is-running' : ''} ${
            activeWindowId === 'vscode' ? 'is-focused' : ''
          }`}
          aria-label="Code Workspace"
          title="VS Code Workspace"
          onClick={() => (vscodeWin?.isOpen ? toggleTaskbarWindow('vscode') : openAppWindow('vscode'))}
        >
          <VSCodeIcon size={22} />
          {vscodeWin?.isOpen && <span className="task-dot" aria-hidden="true" />}
        </button>

        <a
          href="https://github.com/Akil81485"
          target="_blank"
          rel="noopener noreferrer"
          className="task-icon-btn"
          aria-label="GitHub Profile (opens in new tab)"
          title="GitHub — Akil81485"
        >
          <SocialBrandIcon brand="github" size={22} />
        </a>

        {extraWindows.map((w) => (
          <button
            key={w.id}
            type="button"
            className={`task-window-pill ${activeWindowId === w.id && !w.isMinimized ? 'is-focused' : ''}`}
            onClick={() => (w.isMinimized ? focusWindow(w.id) : toggleTaskbarWindow(w.id))}
            title={w.title}
          >
            <FolderIcon
              variant={
                w.kind === 'about'
                  ? 'about'
                  : w.kind === 'work'
                    ? 'work'
                    : w.kind === 'skills'
                      ? 'skills'
                      : w.kind === 'contact'
                        ? 'contact'
                        : 'projects'
              }
              size={18}
            />
            <span className="task-window-label">{w.title.split(' — ')[0]}</span>
            <span className="task-dot" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="taskbar-tray" aria-label="System Tray">
        <span className="tray-chevron" title="Show hidden icons" aria-hidden="true">
          ⌃
        </span>
        <span className="tray-ico" title="Network Connected" aria-label="Network Connected">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 6.5a8.5 8.5 0 0 1 12 0M4.5 9a5 5 0 0 1 7 0M7 11.5a1.5 1.5 0 0 1 2 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="8" cy="13.5" r="0.9" fill="currentColor" />
          </svg>
        </span>
        <span className="tray-ico" title="Audio Output" aria-label="Volume">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 6.2h2.6L9.2 3.4v9.2L5.6 9.8H3V6.2z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
            <path d="M11.5 5.7a3.5 3.5 0 0 1 0 4.6M13.2 4.1a5.8 5.8 0 0 1 0 7.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </span>
        <span className="tray-ico" title="Battery" aria-label="Battery">
          <svg width="18" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
            <rect x="1.5" y="3" width="14.5" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
            <rect x="3.2" y="4.7" width="10" height="4.6" rx="0.6" fill="currentColor" />
            <path d="M17.5 5.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
        <TaskbarClock />
        <button type="button" className={`tray-notif-btn ${notificationCenterOpen ? 'is-active' : ''}`} aria-label="Notification Centre" aria-expanded={notificationCenterOpen} title="Notifications" onClick={(e) => { e.stopPropagation(); toggleNotificationCenter(); }}>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2a4 4 0 0 0-4 4v2.7L2.8 11a.7.7 0 0 0 .6 1h9.2a.7.7 0 0 0 .6-1L12 8.7V6a4 4 0 0 0-4-4Z" stroke="currentColor" strokeWidth="1.3"/><path d="M6.5 13a1.5 1.5 0 0 0 3 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
          {notifications.length > 0 && <span className="tray-notif-badge">{notifications.length}</span>}
        </button>
      </div>
      {notificationCenterOpen && (
        <div className="win-notification-center" role="dialog" aria-label="Notification Centre" onClick={(e) => e.stopPropagation()}>
          <div className="notif-header"><span>Notifications</span>{notifications.length > 0 && <button type="button" className="notif-clear-btn" onClick={clearNotifications}>Clear all</button>}</div>
          <div className="notif-list">{notifications.length === 0 ? <div className="notif-empty">No new notifications</div> : notifications.map((n) => (<div key={n.id} className="notif-item"><div className="notif-item-top"><strong>{n.title}</strong><span>{n.time}</span></div><p>{n.message}</p></div>))}</div>
          <div className="notif-footer"><button type="button" className="notif-action-btn" onClick={() => openAppWindow('settings')}>Personalize OS</button></div>
        </div>
      )}
    </footer>
  );
};
