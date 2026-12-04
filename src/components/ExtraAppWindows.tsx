import React, { useState } from 'react';
import { PROFILE, PROJECTS, SOCIAL_LINKS } from '../data/portfolioData';
import { useWindowManager } from '../context/WindowManager';
import { SocialBrandIcon } from './WinIcons';

export const BrowserAppView: React.FC = () => {
  const { openSection, openProjectDetail } = useWindowManager();

  return (
    <div className="browser-shell">
      <div className="browser-bar">
        <span className="browser-pill">akilan://bookmarks</span>
      </div>
      <div className="browser-content">
        <h3>Quick Bookmarks &amp; Verified Profiles</h3>
        <p className="doc-muted">
          Direct external links open in a new tab with <code>rel=&quot;noopener noreferrer&quot;</code>.
        </p>
        <div className="browser-grid">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="browser-card"
            >
              <SocialBrandIcon brand={s.iconKey} size={36} />
              <div>
                <strong>{s.name}</strong>
                <span>{s.subtitle}</span>
              </div>
            </a>
          ))}
        </div>

        <h4 className="browser-subhead">Jump to Portfolio Sections</h4>
        <div className="action-row">
          <button type="button" className="btn-secondary" onClick={() => openSection('About')}>
            About
          </button>
          <button type="button" className="btn-secondary" onClick={() => openSection('Projects')}>
            Projects
          </button>
          <button type="button" className="btn-secondary" onClick={() => openSection('Skills')}>
            Skills
          </button>
          {PROJECTS.slice(0, 2).map((p) => (
            <button key={p.id} type="button" className="btn-secondary" onClick={() => openProjectDetail(p.id)}>
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const VSCodeAppView: React.FC = () => {
  const { openProjectDetail } = useWindowManager();
  const [selectedFile, setSelectedFile] = useState<'profile.json' | 'projects.json'>('profile.json');

  const profileJson = JSON.stringify(
    {
      name: PROFILE.name,
      role: PROFILE.headline,
      focus: PROFILE.careerInterests,
      github: 'https://github.com/Akil81485',
      linkedin: 'https://www.linkedin.com/in/akilanofficial/',
    },
    null,
    2,
  );

  const projectsJson = JSON.stringify(
    PROJECTS.map((p) => ({
      name: p.name,
      stack: p.technologies,
      summary: p.overview,
    })),
    null,
    2,
  );

  return (
    <div className="vscode-shell">
      <aside className="vscode-sidebar" aria-label="Workspace Explorer">
        <div className="vscode-side-title">EXPLORER</div>
        <button
          type="button"
          className={`vscode-file-btn ${selectedFile === 'profile.json' ? 'is-active' : ''}`}
          onClick={() => setSelectedFile('profile.json')}
        >
          profile.json
        </button>
        <button
          type="button"
          className={`vscode-file-btn ${selectedFile === 'projects.json' ? 'is-active' : ''}`}
          onClick={() => setSelectedFile('projects.json')}
        >
          projects.json
        </button>
        <div className="vscode-side-title">OPEN PROJECT</div>
        {PROJECTS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="vscode-file-btn"
            onClick={() => openProjectDetail(p.id)}
          >
            {p.id}.md
          </button>
        ))}
      </aside>
      <div className="vscode-editor">
        <div className="vscode-tab">{selectedFile}</div>
        <pre className="vscode-code" translate="no">
          <code>{selectedFile === 'profile.json' ? profileJson : projectsJson}</code>
        </pre>
      </div>
    </div>
  );
};
