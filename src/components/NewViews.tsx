import React from 'react';
import { useWindowManager } from '../context/WindowManager';
import { PROFILE, PROJECTS, SKILL_CATEGORIES, WORK_ENTRIES } from '../data/portfolioData';

export const ResearchView: React.FC = () => {
  const { openSection, openProjectDetail } = useWindowManager();
  return (
    <div className="view-container">
      <div className="view-header"><h2>Research &amp; Publications</h2><p>AI systems, clinical knowledge transfer, and applied ML papers</p></div>
      <div className="cards-grid">
        {PROJECTS.slice(0, 4).map((item) => (
          <div key={item.id} className="os-card">
            <span className="badge-pill">{item.category}</span>
            <h3>{item.name}</h3>
            <p>{item.tagline}</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button type="button" className="notif-action-btn" onClick={() => openProjectDetail(item.id)}>Inspect Paper / Spec</button>
              <button type="button" className="notif-clear-btn" onClick={() => openSection('Projects')}>All Projects</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CertificationsView: React.FC = () => {
  const certs = [
    { id: 'c1', title: 'AWS Academy Cloud Foundations', issuer: 'Amazon Web Services', year: '2024' },
    { id: 'c2', title: 'Generative AI & LLM Engineering', issuer: 'DeepLearning.AI', year: '2025' },
    { id: 'c3', title: 'Full-Stack TypeScript & React Systems', issuer: 'MIT Anna University Lab', year: '2024' },
  ];
  return (
    <div className="view-container">
      <div className="view-header"><h2>Certifications &amp; Credentials</h2><p>Verified cloud, AI, and software engineering milestones</p></div>
      <div className="cards-grid">
        {certs.map((c) => (
          <div key={c.id} className="os-card"><span className="badge-pill">{c.year}</span><h3>{c.title}</h3><p>{c.issuer}</p></div>
        ))}
      </div>
    </div>
  );
};

export const ResumeView: React.FC = () => {
  const { openSection, openProjectDetail, addNotification } = useWindowManager();

  return (
    <div className="win-section-view" style={{ padding: '20px', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '14px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '22px', color: '#ffffff' }}>{PROFILE.name} — Curriculum Vitae</h2>
          <p style={{ margin: '4px 0 0', color: '#38bdf8', fontSize: '14px', fontWeight: 500 }}>{PROFILE.headline}</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="notif-action-btn"
            onClick={() => {
              addNotification('Resume Ready', 'Use browser Print (Ctrl+P) to save a PDF copy of this CV.');
              window.print();
            }}
          >
            Print / Save PDF
          </button>
          <button type="button" className="notif-action-btn" onClick={() => openSection('Contact')}>
            Contact Akilan
          </button>
        </div>
      </div>

      <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: '#cbd5e1' }}>{PROFILE.intro}</p>

      <div>
        <h3 style={{ margin: '0 0 10px', fontSize: '15px', color: '#a3e635' }}>Education</h3>
        <div style={{ display: 'grid', gap: '10px' }}>
          {PROFILE.education.map((edu) => (
            <div key={edu.degree} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px 14px' }}>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#fff' }}>{edu.degree}</div>
              <div style={{ fontSize: '12.5px', color: '#94a3b8' }}>{edu.institution} • {edu.period}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ margin: '0 0 10px', fontSize: '15px', color: '#a3e635' }}>Experience</h3>
        <div style={{ display: 'grid', gap: '10px' }}>
          {WORK_ENTRIES.map((work, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '12px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                <strong style={{ color: '#fff', fontSize: '14px' }}>{work.role} — {work.organization}</strong>
                <span style={{ fontSize: '12px', color: '#38bdf8' }}>{work.duration} ({work.employmentType})</span>
              </div>
              <ul style={{ margin: '8px 0 0', paddingLeft: '18px', fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.5 }}>
                {work.responsibilities.slice(0, 3).map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ margin: '0 0 10px', fontSize: '15px', color: '#a3e635' }}>Featured Projects</h3>
        <div style={{ display: 'grid', gap: '8px' }}>
          {PROJECTS.slice(0, 4).map((proj) => (
            <div key={proj.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px 14px' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '13.5px', color: '#fff' }}>{proj.name}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{proj.technologies.slice(0, 4).join(' • ')}</div>
              </div>
              <button type="button" className="notif-action-btn" onClick={() => openProjectDetail(proj.id)}>
                Open
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ margin: '0 0 10px', fontSize: '15px', color: '#a3e635' }}>Technical Skills</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px 12px' }}>
              <div style={{ fontWeight: 600, fontSize: '13px', color: '#38bdf8', marginBottom: '6px' }}>{cat.title}</div>
              <div style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: 1.5 }}>
                {cat.items.map((item) => item.name).join(', ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface TrashItem {
  id: string;
  name: string;
  originalPath: string;
  deletedAt: string;
  size: string;
}

const INITIAL_TRASH: TrashItem[] = [
  { id: 't1', name: 'old-bootstrap-cv-v1.html', originalPath: 'C:\\Users\\Akilan\\Legacy\\', deletedAt: '2025-01-14', size: '42 KB' },
  { id: 't2', name: 'unused-css-overrides.bak', originalPath: 'C:\\Users\\Akilan\\Styles\\', deletedAt: '2025-02-02', size: '18 KB' },
  { id: 't3', name: 'draft-architecture-notes.txt', originalPath: 'C:\\Users\\Akilan\\Documents\\', deletedAt: '2025-02-19', size: '6 KB' },
];

export const RecycleBinView: React.FC = () => {
  const { addNotification } = useWindowManager();
  const [items, setItems] = React.useState<TrashItem[]>(INITIAL_TRASH);

  const handleRestore = (item: TrashItem) => {
    setItems((prev) => prev.filter((x) => x.id !== item.id));
    addNotification('Item Restored', `Restored ${item.name} to ${item.originalPath}`);
  };

  const handleEmpty = () => {
    if (items.length === 0) return;
    setItems([]);
    addNotification('Recycle Bin Emptied', 'All archived draft items have been permanently removed.');
  };

  return (
    <div className="win-section-view" style={{ padding: '20px', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '18px', color: '#fff' }}>Recycle Bin</h2>
          <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#94a3b8' }}>{items.length} item(s) in bin</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="button" className="notif-action-btn" onClick={handleEmpty} disabled={items.length === 0}>
            Empty Recycle Bin
          </button>
          {items.length === 0 && (
            <button type="button" className="notif-action-btn" onClick={() => setItems(INITIAL_TRASH)}>
              Reset Demo Items
            </button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div style={{ padding: '40px 20px', textAlign: 'center', color: '#94a3b8', fontSize: '13.5px' }}>
          The Recycle Bin is empty.
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '8px' }}>
          {items.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px 14px' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '13.5px', color: '#fff' }}>{item.name}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{item.originalPath} • {item.size} • Deleted {item.deletedAt}</div>
              </div>
              <button type="button" className="notif-action-btn" onClick={() => handleRestore(item)}>
                Restore
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const SettingsView: React.FC = () => {
  const {
    iconSize,
    setIconSize,
    showDesktopIcons,
    setShowDesktopIcons,
    wallpaperAccent,
    setWallpaperAccent,
    refreshDesktop,
    setPowerState,
    addNotification,
  } = useWindowManager();

  return (
    <div className="win-section-view" style={{ padding: '20px', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '18px', color: '#fff' }}>Personalization & System Settings</h2>
        <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: '#94a3b8' }}>Customize AKILAN OS desktop appearance and behavior.</p>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ fontWeight: 600, fontSize: '14px', color: '#38bdf8' }}>Wallpaper Lighting Accent</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {(['electric-blue', 'lime-cyan', 'midnight'] as const).map((accent) => (
            <button
              key={accent}
              type="button"
              className="notif-action-btn"
              style={{
                borderColor: wallpaperAccent === accent ? '#a3e635' : undefined,
                background: wallpaperAccent === accent ? 'rgba(163, 230, 53, 0.16)' : undefined,
              }}
              onClick={() => {
                setWallpaperAccent(accent);
                addNotification('Theme Updated', `Wallpaper accent switched to ${accent}.`);
              }}
            >
              {accent}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ fontWeight: 600, fontSize: '14px', color: '#38bdf8' }}>Desktop Icons</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {(['small', 'medium', 'large'] as const).map((size) => (
            <button
              key={size}
              type="button"
              className="notif-action-btn"
              style={{
                borderColor: iconSize === size ? '#38bdf8' : undefined,
                background: iconSize === size ? 'rgba(56, 189, 248, 0.18)' : undefined,
              }}
              onClick={() => setIconSize(size)}
            >
              Size: {size}
            </button>
          ))}
          <button
            type="button"
            className="notif-action-btn"
            onClick={() => setShowDesktopIcons(!showDesktopIcons)}
          >
            {showDesktopIcons ? 'Hide Desktop Icons' : 'Show Desktop Icons'}
          </button>
        </div>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: '14px', color: '#fff' }}>System Actions</div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Refresh desktop layout or lock the session.</div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="button" className="notif-action-btn" onClick={refreshDesktop}>
            Refresh Desktop
          </button>
          <button type="button" className="notif-action-btn" onClick={() => setPowerState('locked')}>
            Lock Screen
          </button>
        </div>
      </div>
    </div>
  );
};
