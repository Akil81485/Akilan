import React from 'react';
import {
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
  WORK_ENTRIES,
} from '../data/portfolioData';
import { useWindowManager } from '../context/WindowManager';
import { FolderIcon, SocialBrandIcon } from './WinIcons';

export const AboutView: React.FC = () => {
  const { openSection } = useWindowManager();

  return (
    <div className="section-doc">
      <div className="about-hero">
        <img
          src={`${import.meta.env.BASE_URL}assets/Focused%20Laptop%20Workspace%20Portrait.png`}
          alt="Akilan K. working at his laptop"
          width={144}
          height={144}
          loading="lazy"
          className="about-avatar"
        />
        <div className="about-hero-meta">
          <span className="status-pill">Profile</span>
          <h3 className="doc-title">{PROFILE.name}</h3>
          <p className="doc-subtitle">{PROFILE.headline}</p>
          <p className="doc-paragraph">{PROFILE.intro}</p>
          <div className="action-row">
            <button type="button" className="btn-primary" onClick={() => openSection('Projects')}>
              View Projects
            </button>
            <button type="button" className="btn-secondary" onClick={() => openSection('Contact')}>
              Contact Options
            </button>
          </div>
        </div>
      </div>

      <div className="doc-grid-2">
        <article className="info-panel">
          <h4>Education</h4>
          {PROFILE.education.map((edu, idx) => (
            <div key={idx} className="info-item">
              <strong>{edu.degree}</strong>
              <p className="muted-note">{edu.institution}</p>
              <p className="muted-note">{edu.period}</p>
            </div>
          ))}
        </article>

        <article className="info-panel">
          <h4>Professional Goals</h4>
          <p>{PROFILE.professionalGoals}</p>
        </article>

        <article className="info-panel">
          <h4>Career Interests</h4>
          <ul className="clean-list">
            {PROFILE.careerInterests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="info-panel">
          <h4>Technical Interests</h4>
          <ul className="clean-list">
            {PROFILE.technicalInterests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
};

export const WorkView: React.FC = () => {
  return (
    <div className="section-doc">
      <div className="section-header-bar">
        <div>
          <h3 className="doc-title">Work &amp; Internship Experience</h3>
          <p className="doc-muted">
            Experience timeline aligned with the roles and dates shown on LinkedIn.
          </p>
        </div>
      </div>

      <div className="stack-list">
        {WORK_ENTRIES.map((entry, idx) => (
          <article key={idx} className={`work-card ${entry.isPendingTemplate ? 'is-pending' : ''}`}>
            <div className="work-card-top">
              <div>
                <div className="work-org-row">
                  <FolderIcon variant="work" size={24} />
                  <h4>{entry.organization}</h4>
                </div>
                <p className="work-role">{entry.role}</p>
              </div>
              <div className="work-meta-right">
                <span className="meta-chip">{entry.employmentType}</span>
                <span className="meta-chip">{entry.duration}</span>
              </div>
            </div>

            <div className="work-cols">
              <div>
                <h5>Responsibilities</h5>
                <ul className="clean-list">
                  {entry.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h5>Actual Contributions</h5>
                <ul className="clean-list">
                  {entry.contributions.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="tech-badges">
              {entry.technologies.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const ProjectsListView: React.FC = () => {
  const { openProjectDetail } = useWindowManager();
  const [query, setQuery] = React.useState('');
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? PROJECTS.filter((project) =>
        [
          project.name,
          project.category,
          project.tagline,
          project.overview,
          ...project.technologies,
        ].join(' ').toLowerCase().includes(normalizedQuery),
      )
    : PROJECTS;

  return (
    <div className="section-doc projects-view">
      <div className="projects-heading">
        <div>
          <h3 className="doc-title">Project Library</h3>
          <p className="doc-muted">Browse the work by project folder. Open any folder for its full brief, workflow, stack and source links.</p>
        </div>
        <span className="projects-count">{filtered.length} of {PROJECTS.length}</span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No project folders match “{query}”.</div>
      ) : (
        <div className="projects-grid projects-grid--folders">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-folder-card project-folder-card--clean"
              onClick={() => openProjectDetail(project.id)}
              aria-label={`Open ${project.name} project details`}
            >
              <span className="project-folder-icon">
                <FolderIcon variant="projects" size={34} />
              </span>
              <span className="project-folder-copy">
                <strong className="project-card-name">{project.name}</strong>
                <span className="project-folder-category">{project.category}</span>
                <span className="project-card-desc">{project.overview}</span>
              </span>
              <span className="project-folder-open">Open folder <span aria-hidden="true">↗</span></span>
            </button>
          ))}
        </div>
      )}

      <div className="projects-search-footer">
        <label htmlFor="project-library-search">Search project folders</label>
        <input
          id="project-library-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by project, category or technology…"
          autoComplete="off"
        />
        {query && (
          <button type="button" className="projects-clear-search" onClick={() => setQuery('')}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export const ProjectDetailView: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const { openSection } = useWindowManager();
  const sourceLinks = [
    ...(project.repoUrl ? [{ label: 'Main repository', url: project.repoUrl }] : []),
    ...(project.relatedRepoUrls ?? []),
  ];

  return (
    <div className="section-doc project-detail-view">
      <div className="project-detail-hero">
        <div className="project-detail-title-row">
          <FolderIcon variant="projects" size={40} />
          <div>
            <span className="project-category">{project.category}</span>
            <h3 className="doc-title">{project.name}</h3>
            <p className="doc-subtitle">{project.tagline}</p>
          </div>
        </div>
        <div className="action-row">
          {sourceLinks.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {source.label}
            </a>
          ))}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Live Demo
            </a>
          )}
        </div>
      </div>

      <div className="doc-grid-2">
        <article className="info-panel">
          <h4>Project Overview</h4>
          <p>{project.overview}</p>
        </article>
        <article className="info-panel">
          <h4>Role &amp; Contribution</h4>
          <p>{project.roleAndContribution}</p>
        </article>
        <article className="info-panel">
          <h4>Problem</h4>
          <p>{project.problemStatement}</p>
        </article>
        <article className="info-panel">
          <h4>Solution</h4>
          <p>{project.solution}</p>
        </article>
      </div>

      <article className="info-panel">
        <h4>Technology Stack</h4>
        <div className="tech-badges">
          {project.technologies.map((technology) => (
            <span key={technology} className="tech-badge">{technology}</span>
          ))}
        </div>
      </article>

      <article className="info-panel">
        <h4>System Workflow</h4>
        <div className="arch-diagram-canvas" role="img" aria-label={`${project.name} workflow diagram`}>
          {project.architectureSteps.map((step, index) => (
            <React.Fragment key={step.label}>
              <div className="arch-node">
                <strong>{step.label}</strong>
                <span>{step.detail}</span>
              </div>
              {index < project.architectureSteps.length - 1 && (
                <svg className="arch-arrow" width="32" height="20" viewBox="0 0 32 20" aria-hidden="true">
                  <line x1="2" y1="10" x2="24" y2="10" stroke="#0F172A" strokeWidth="2" />
                  <polygon points="23,5 31,10 23,15" fill="#0F172A" />
                </svg>
              )}
            </React.Fragment>
          ))}
        </div>
      </article>

      <article className="info-panel">
        <h4>Evidence, Challenges &amp; Outcomes</h4>
        <p>{project.challengesAndOutcomes || 'No additional outcome or benchmark is documented in the public repository.'}</p>
        <p className="muted-note project-evidence-note">{project.screenshotsStatus}</p>
      </article>

      <div className="detail-footer-nav">
        <button type="button" className="btn-secondary" onClick={() => openSection('Projects')}>
          Back to Project Library
        </button>
      </div>
    </div>
  );
};

export const SkillsView: React.FC = () => {
  return (
    <div className="section-doc">
      <div className="section-header-bar">
        <div>
          <h3 className="doc-title">Technical Skills</h3>
          <p className="doc-muted">
            Organized by domain using confirmed technologies from Akilan&rsquo;s portfolio, without arbitrary skill percentages.
          </p>
        </div>
      </div>

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((category) => (
          <article key={category.id} className="info-panel skill-category-card">
            <h4>{category.title}</h4>
            <ul className="skill-item-list">
              {category.items.map((item) => (
                <li key={item.name} className={item.verified ? 'is-verified' : 'is-pending'}>
                  <div className="skill-item-title">
                    <strong>{item.name}</strong>
                    {!item.verified && <span className="pending-tag">Pending</span>}
                  </div>
                  <span>{item.context}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
};

export const ContactView: React.FC = () => {
  return (
    <div className="section-doc">
      <div className="contact-banner">
        <div>
          <h3 className="doc-title">Connect with Akilan K.</h3>
          <p className="doc-subtitle">{PROFILE.headline}</p>
          <p className="doc-paragraph">
            Open to conversations about cloud, data, AI/ML, application security and software engineering opportunities.
          </p>
        </div>
        <div className="contact-cta-group">
          {PROFILE.email ? (
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              Email Akilan
            </a>
          ) : (
            <div className="pending-box">
              <strong>Verified Email Address</strong>
              <span>Email address needs to be supplied in portfolio configuration.</span>
            </div>
          )}
          {PROFILE.resumeUrl ? (
            <a href={PROFILE.resumeUrl} download className="btn-secondary">
              Download Resume
            </a>
          ) : (
            <div className="pending-box">
              <strong>Resume PDF</strong>
              <span>Resume file is not yet available in assets — ready to link once added.</span>
            </div>
          )}
        </div>
      </div>

      <article className="info-panel">
        <h4>Social &amp; Platform Links</h4>
        <div className="contact-links-grid">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <SocialBrandIcon brand={item.iconKey} size={42} />
              <div className="contact-link-text">
                <strong>{item.name}</strong>
                <span>{item.subtitle}</span>
                {item.note && <small className="link-clarification">{item.note}</small>}
              </div>
            </a>
          ))}
        </div>
      </article>
    </div>
  );
};

