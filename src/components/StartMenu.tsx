import React from 'react';
import { useWindowManager } from '../context/WindowManager';
import { PROFILE, PROJECTS, SOCIAL_LINKS, SectionId } from '../data/portfolioData';
import { FolderIcon, ThisPCIcon, WinStartIcon } from './WinIcons';

export const StartMenu: React.FC = () => {
  const { startMenuOpen, setStartMenuOpen, setSearchOpen, openSection, openAppWindow, recentSections, setPowerState } = useWindowManager();
  if (!startMenuOpen) return null;
  const closeAnd = (fn: () => void) => { setStartMenuOpen(false); fn(); };
  const pinnedApps = [
    { id: 'about', label: 'About Me', icon: <FolderIcon variant="about" size={28} />, action: () => openSection('About') },
    { id: 'work', label: 'Experience', icon: <FolderIcon variant="work" size={28} />, action: () => openSection('Work') },
    { id: 'projects', label: 'Projects', icon: <FolderIcon variant="projects" size={28} />, action: () => openSection('Projects') },
    { id: 'research', label: 'Research', icon: <FolderIcon variant="plain" size={28} />, action: () => openSection('Research') },
    { id: 'certs', label: 'Certifications', icon: <FolderIcon variant="skills" size={28} />, action: () => openSection('Certifications') },
    { id: 'skills', label: 'Skills', icon: <FolderIcon variant="skills" size={28} />, action: () => openSection('Skills') },
    { id: 'resume', label: 'Resume', icon: <FolderIcon variant="work" size={28} />, action: () => openSection('Resume') },
    { id: 'contact', label: 'Contact', icon: <FolderIcon variant="contact" size={28} />, action: () => openSection('Contact') },
    { id: 'thispc', label: 'This PC', icon: <ThisPCIcon size={28} />, action: () => openSection('ThisPC') },
    { id: 'github', label: 'GitHub', icon: <FolderIcon variant="social" size={28} />, action: () => window.open((SOCIAL_LINKS.find((s)=>s.id==='github')?.url||'https://github.com/Akil81485'), '_blank', 'noopener,noreferrer') },
    { id: 'linkedin', label: 'LinkedIn', icon: <FolderIcon variant="contact" size={28} />, action: () => window.open((SOCIAL_LINKS.find((s)=>s.id==='linkedin')?.url||'https://linkedin.com'), '_blank', 'noopener,noreferrer') },
    { id: 'settings', label: 'Settings', icon: <WinStartIcon size={26} />, action: () => openAppWindow('settings') },
  ];
  const featuredProject = PROJECTS[0];
  const secondaryProject = PROJECTS[1];
  const recommendedItems = [
    { id: 'rec-p0', title: featuredProject.name, subtitle: `${featuredProject.category} • Featured Project`, icon: <FolderIcon variant="projects" size={22} />, action: () => openSection('Projects') },
    { id: 'rec-res', title: 'Research & Publications', subtitle: 'Papers, Systems & Technical Reports', icon: <FolderIcon variant="plain" size={22} />, action: () => openSection('Research') },
    { id: 'rec-cv', title: 'Akilan_K_Resume.pdf', subtitle: 'PDF • B.E. CSE (MIT, Anna University)', icon: <FolderIcon variant="work" size={22} />, action: () => openSection('Resume') },
    { id: 'rec-cert', title: 'Certifications & Badges', subtitle: 'Cloud, AI & Security Credentials', icon: <FolderIcon variant="skills" size={22} />, action: () => openSection('Certifications') },
    ...(secondaryProject ? [{ id: 'rec-p1', title: secondaryProject.name, subtitle: `${secondaryProject.category} • Portfolio App`, icon: <FolderIcon variant="projects" size={22} />, action: () => openSection('Projects') }] : []),
    ...recentSections.slice(0, 1).map((sec: SectionId) => ({ id: `rec-${sec}`, title: sec, subtitle: 'Recently opened section', icon: <ThisPCIcon size={22} />, action: () => openSection(sec) })),
  ].slice(0, 6);
  return (
    <div className="start-menu" role="dialog" aria-label="Start Menu" onClick={(e) => e.stopPropagation()}>
      <div className="start-search-bar"><span>&#x1F50D;</span><button type="button" className="start-search-trigger" onClick={() => { setStartMenuOpen(false); setSearchOpen(true); }}>Search apps, projects, skills, and research...</button></div>
      <div className="start-section-header"><span>Pinned</span><button type="button" className="start-all-btn" onClick={() => closeAnd(() => openSection('ThisPC'))}>All apps &rsaquo;</button></div>
      <div className="start-pinned-grid">{pinnedApps.map((app) => (<button key={app.id} type="button" className="start-pinned-item" onClick={() => closeAnd(app.action)}><span className="start-pinned-icon">{app.icon}</span><span className="start-pinned-label">{app.label}</span></button>))}</div>
      <div className="start-section-header"><span>Recommended</span><button type="button" className="start-all-btn" onClick={() => closeAnd(() => openSection('Projects'))}>More &rsaquo;</button></div>
      <div className="start-recommended-grid">{recommendedItems.map((item) => (<button key={item.id} type="button" className="start-recent-item" onClick={() => closeAnd(item.action)}><span className="start-recent-icon">{item.icon}</span><span className="start-recent-meta"><span className="start-recent-title">{item.title}</span><span className="start-recent-sub">{item.subtitle}</span></span></button>))}</div>
      <div className="start-footer"><button type="button" className="start-user-btn" onClick={() => closeAnd(() => openSection('About'))}><span className="start-user-avatar">AK</span><span>{PROFILE.name}</span></button><button type="button" className="start-power-btn" title="Lock Screen" aria-label="Lock Screen" onClick={() => { setStartMenuOpen(false); setPowerState('locked'); }}>&#x23FB;</button></div>
    </div>
  );
};
