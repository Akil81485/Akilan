import React, { useMemo, useState } from 'react';
import { ExplorerFolder, useWindowManager } from '../context/WindowManager';
import { PRIMARY_DESKTOP_SECTIONS, PROJECTS, SOCIAL_LINKS, SectionId } from '../data/portfolioData';
import { AboutView, ContactView, ProjectsListView, SkillsView, WorkView } from './SectionViews';
import { ResearchView } from './NewViews';
import { FolderIcon, SocialBrandIcon, ThisPCIcon } from './WinIcons';

export const FileExplorerContent: React.FC = () => {
  const {
    explorerFolder,
    canGoBack,
    canGoForward,
    navigateExplorer,
    explorerBack,
    explorerForward,
    explorerUp,
    refreshExplorer,
    openSection,
  } = useWindowManager();

  const [filterText, setFilterText] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const breadcrumbs = useMemo(() => {
    if (explorerFolder === 'This PC') return ['This PC'];
    if (explorerFolder === 'Portfolio') return ['This PC', 'Portfolio'];
    if (
      explorerFolder === 'Desktop' ||
      explorerFolder === 'Downloads' ||
      explorerFolder === 'Documents' ||
      explorerFolder === 'Network' ||
      explorerFolder === 'Home' || explorerFolder === 'Quick Access'
    ) {
      return ['This PC', explorerFolder];
    }
    return ['This PC', 'Portfolio', explorerFolder];
  }, [explorerFolder]);

  const filteredSocials = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    const list = q
      ? SOCIAL_LINKS.filter(
          (s) => s.name.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q),
        )
      : [...SOCIAL_LINKS];
    if (sortAsc) list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [filterText, sortAsc]);

  const portfolioFolders: { id: SectionId; label: string; variant: 'about' | 'work' | 'projects' | 'skills' | 'contact' | 'social' }[] = [
    { id: 'About', label: 'About', variant: 'about' },
    { id: 'Work', label: 'Work', variant: 'work' },
    { id: 'Projects', label: 'Projects', variant: 'projects' },
    { id: 'Skills', label: 'Skills', variant: 'skills' },
    { id: 'Contact', label: 'Contact', variant: 'contact' },
    { id: 'Social Media', label: 'Social Media', variant: 'social' },
  ];

  const getItemCountLabel = () => {
    switch (explorerFolder) {
      case 'Social Media':
        return `${filteredSocials.length} item${filteredSocials.length === 1 ? '' : 's'}`;
      case 'Research':
        return 'Research items';
      case 'Projects':
        return `${PROJECTS.length} projects`;
      case 'Portfolio':
      case 'This PC':
      case 'Home':
      case 'Home':
      case 'Quick Access':
        return `${portfolioFolders.length} folders`;
      case 'Desktop':
        return `${PRIMARY_DESKTOP_SECTIONS.length} shortcuts`;
      case 'Network':
        return '5 public profiles';
      default:
        return 'Ready';
    }
  };

  const handleBreadcrumbClick = (seg: string) => {
    if (seg === 'This PC') navigateExplorer('This PC');
    else if (seg === 'Portfolio') navigateExplorer('Portfolio');
  };

  return (
    <div className="fe-shell">
      {/* Navigation & Search Row */}
      <div className="fe-nav-row">
        <div className="fe-nav-btns">
          <button
            type="button"
            className="fe-icon-btn"
            aria-label="Back"
            title="Back"
            disabled={!canGoBack}
            onClick={explorerBack}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="fe-icon-btn"
            aria-label="Forward"
            title="Forward"
            disabled={!canGoForward}
            onClick={explorerForward}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="fe-icon-btn"
            aria-label="Up one folder"
            title="Up"
            disabled={explorerFolder === 'This PC'}
            onClick={explorerUp}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="fe-icon-btn"
            aria-label="Refresh folder"
            title="Refresh"
            onClick={refreshExplorer}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M13.5 8A5.5 5.5 0 1 1 12 4.2M13.5 2.5v2.7h-2.7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <nav className="fe-breadcrumb" aria-label="Folder path">
          <ThisPCIcon size={15} />
          {breadcrumbs.map((seg, idx) => (
            <React.Fragment key={seg}>
              <span className="fe-crumb-sep" aria-hidden="true">
                ›
              </span>
              {idx < breadcrumbs.length - 1 ? (
                <button type="button" className="fe-crumb-link" onClick={() => handleBreadcrumbClick(seg)}>
                  {seg}
                </button>
              ) : (
                <span className="fe-crumb-current">{seg}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="fe-search-wrap">
          <label htmlFor="fe-search-input" className="sr-only">
            Search {explorerFolder}
          </label>
          <input
            id="fe-search-input"
            type="search"
            className="fe-search-input"
            placeholder={`Search ${explorerFolder}…`}
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            autoComplete="off"
          />
          <svg className="fe-search-ico" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 11l3.2 3.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Command Toolbar */}
      <div className="fe-toolbar">
        <div className="fe-toolbar-group">
          <button
            type="button"
            className="fe-tool-btn"
            onClick={() => openSection('Contact')}
            title="Open Contact"
          >
            <span className="fe-plus-circle" aria-hidden="true">+</span>
            <span>Connect</span>
          </button>
          <span className="fe-tool-divider" aria-hidden="true" />
          <button
            type="button"
            className={`fe-tool-btn ${sortAsc ? 'is-active' : ''}`}
            onClick={() => setSortAsc((v) => !v)}
            title="Toggle A–Z Sort"
          >
            <span>⇅ Sort</span>
          </button>
          <button
            type="button"
            className="fe-tool-btn"
            onClick={() => setViewMode((v) => (v === 'grid' ? 'list' : 'grid'))}
            title="Switch View"
          >
            <span>☰ {viewMode === 'grid' ? 'Grid' : 'List'}</span>
          </button>
        </div>

        {explorerFolder !== 'Social Media' &&
          explorerFolder !== 'Portfolio' &&
          explorerFolder !== 'This PC' &&
          explorerFolder !== 'Home' && explorerFolder !== 'Quick Access' &&
          explorerFolder !== 'Desktop' &&
          explorerFolder !== 'Downloads' &&
          explorerFolder !== 'Documents' &&
          explorerFolder !== 'Network' && (
            <button
              type="button"
              className="fe-popout-btn"
              onClick={() => openSection(explorerFolder as SectionId)}
            >
              Open as Window
            </button>
          )}
      </div>

      {/* Split Sidebar + Main Pane */}
      <div className="fe-split">
        <aside className="fe-sidebar" aria-label="File Explorer Navigation">
          <div className="fe-side-group">
            <button
              type="button"
              className={`fe-side-item ${explorerFolder === 'Home' || explorerFolder === 'Quick Access' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('Home');
              }}
            >
              <span className="fe-side-star" aria-hidden="true">★</span>
              <span>Home</span>
            </button>
            <button
              type="button"
              className={`fe-side-item is-indented ${explorerFolder === 'Desktop' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('Desktop');
              }}
            >
              <ThisPCIcon size={14} />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              className={`fe-side-item is-indented ${explorerFolder === 'Downloads' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('Downloads');
              }}
            >
              <span className="fe-side-glyph" aria-hidden="true">⬇</span>
              <span>Downloads</span>
            </button>
            <button
              type="button"
              className={`fe-side-item is-indented ${explorerFolder === 'Documents' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('Documents');
              }}
            >
              <span className="fe-side-glyph" aria-hidden="true">📄</span>
              <span>Documents</span>
            </button>
            <button
              type="button"
              className={`fe-side-item is-indented ${explorerFolder === 'Projects' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('Projects');
              }}
            >
              <FolderIcon variant="projects" size={16} />
              <span>Projects</span>
            </button>
            <button
              type="button"
              className={`fe-side-item is-indented ${explorerFolder === 'Research' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('Research');
              }}
            >
              <FolderIcon variant="plain" size={16} />
              <span>Research</span>
            </button>
          </div>

          <div className="fe-side-group">
            <button
              type="button"
              className={`fe-side-item ${explorerFolder === 'Portfolio' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('Portfolio');
              }}
            >
              <ThisPCIcon size={14} />
              <span>Portfolio</span>
            </button>
            {portfolioFolders.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`fe-side-item is-indented ${explorerFolder === item.id ? 'is-selected' : ''}`}
                onClick={() => {
                  setFilterText('');
                  navigateExplorer(item.id);
                }}
              >
                <FolderIcon variant={item.variant === 'social' ? 'plain' : item.variant} size={16} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="fe-side-group">
            <button
              type="button"
              className={`fe-side-item ${explorerFolder === 'This PC' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('This PC');
              }}
            >
              <ThisPCIcon size={14} />
              <span>This PC</span>
            </button>
            <button
              type="button"
              className={`fe-side-item ${explorerFolder === 'Network' ? 'is-selected' : ''}`}
              onClick={() => {
                setFilterText('');
                navigateExplorer('Network');
              }}
            >
              <span className="fe-side-glyph" aria-hidden="true">🌐</span>
              <span>Network</span>
            </button>
          </div>
        </aside>

        <div className="fe-main" tabIndex={0}>
          {explorerFolder === 'Social Media' && (
            <>
              {filteredSocials.length === 0 ? (
                <div className="empty-state">No shortcuts match &ldquo;{filterText}&rdquo;.</div>
              ) : (
                <div className={viewMode === 'grid' ? 'social-grid' : 'social-list'}>
                  {filteredSocials.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`social-shortcut ${selectedId === item.id ? 'is-selected' : ''} ${
                        viewMode === 'list' ? 'is-list' : ''
                      }`}
                      onClick={() => setSelectedId(item.id)}
                      title={item.note ? `${item.name} — ${item.note}` : `Open ${item.name} in a new tab`}
                    >
                      <SocialBrandIcon brand={item.iconKey} size={viewMode === 'grid' ? 56 : 32} />
                      <span className="social-label-wrap">
                        <span className="social-name">{item.name}</span>
                        {item.note && (
                          <span className="social-note">
                            {item.id === 'discord' ? 'Login interface' : 'Storefront'}
                          </span>
                        )}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </>
          )}

          {explorerFolder === 'About' && <AboutView />}
          {explorerFolder === 'Work' && <WorkView />}
          {explorerFolder === 'Projects' && <ProjectsListView />}
          {explorerFolder === 'Skills' && <SkillsView />}
          {explorerFolder === 'Contact' && <ContactView />}
          {explorerFolder === 'Research' && <ResearchView />}

          {(explorerFolder === 'Portfolio' || explorerFolder === 'This PC' || explorerFolder === 'Quick Access' || explorerFolder === 'Home') && (
            <div className="folder-grid">
              {portfolioFolders.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="folder-tile"
                  onClick={() => navigateExplorer(item.id as ExplorerFolder)}
                >
                  <FolderIcon variant={item.variant === 'social' ? 'plain' : item.variant} size={48} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {explorerFolder === 'Desktop' && (
            <div className="folder-grid">
              {PRIMARY_DESKTOP_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  className="folder-tile"
                  onClick={() => openSection(sec.id)}
                >
                  <FolderIcon
                    variant={sec.id.toLowerCase() as 'about' | 'work' | 'projects' | 'skills' | 'contact'}
                    size={48}
                  />
                  <span>{sec.label}</span>
                </button>
              ))}
            </div>
          )}

          {(explorerFolder === 'Downloads' || explorerFolder === 'Documents') && (
            <div className="section-doc">
              <article className="info-panel">
                <h4>{explorerFolder}</h4>
                <p className="muted-note">
                  {explorerFolder === 'Downloads'
                    ? 'Resume PDF is not yet placed in assets. Once added, it will appear here and in Contact.'
                    : 'Portfolio documentation and project writeups are accessible via the About, Work, Projects, and Skills folders.'}
                </p>
                <div className="action-row">
                  <button type="button" className="btn-secondary" onClick={() => navigateExplorer('Projects')}>
                    Browse Projects
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => navigateExplorer('About')}>
                    Open About
                  </button>
                </div>
              </article>
            </div>
          )}

          {explorerFolder === 'Network' && (
            <div className="section-doc">
              <article className="info-panel">
                <h4>Verified Network Profiles</h4>
                <div className="social-grid">
                  {SOCIAL_LINKS.slice(0, 5).map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-shortcut"
                    >
                      <SocialBrandIcon brand={item.iconKey} size={52} />
                      <span className="social-name">{item.name}</span>
                    </a>
                  ))}
                </div>
              </article>
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <footer className="fe-status">
        <span>{getItemCountLabel()}</span>
        <div className="fe-status-views" role="group" aria-label="Explorer view density">
          <button
            type="button"
            className={`fe-density-btn ${viewMode === 'list' ? 'is-active' : ''}`}
            aria-label="Details list view"
            onClick={() => setViewMode('list')}
          >
            ☰
          </button>
          <button
            type="button"
            className={`fe-density-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
            aria-label="Large icons view"
            onClick={() => setViewMode('grid')}
          >
            ⊞
          </button>
        </div>
      </footer>
    </div>
  );
};
