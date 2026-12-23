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

export const ProjectsListView: React.FC<{ filterText?: string }> = ({ filterText = '' }) => {
  const { openProjectDetail } = useWindowManager();
  const q = filterText.trim().toLowerCase();
  const filtered = q
    ? PROJECTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q) ||
          p.overview.toLowerCase().includes(q),
      )
    : PROJECTS;

  return (
    <div className="section-doc">
      <div className="section-header-bar">
        <div>
          <h3 className="doc-title">Projects</h3>
          <p className="doc-muted">A curated index of public GitHub projects. Open a folder to explore its problem, approach, architecture, stack and source code.</p>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No projects match &ldquo;{filterText}&rdquo;.</div>
      ) : (
        <div className="projects-grid">
          {filtered.map((proj, index) => (
            <button
              key={proj.id}
              type="button"
              className="project-folder-card"
              onClick={() => openProjectDetail(proj.id)}
            >
              <div className="project-card-head">
                <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                <FolderIcon variant="projects" size={38} />
                <div className="project-card-titles">
                  <strong className="project-card-name">{proj.name}</strong>
                  <span className="project-card-tagline">{proj.tagline}</span>
                </div>
              </div>
              <span className="project-category">{proj.category}</span>
              <p className="project-card-desc">{proj.overview}</p>
              <div className="tech-badges">
                {proj.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
              <span className="open-link-hint">Open project details</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const ProjectDetailView: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const { openSection } = useWindowManager();

  return (
    <div className="section-doc">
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
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              GitHub Repository
            </a>
          ) : (
            <span className="pending-pill">GitHub repository URL pending</span>
          )}
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Live Demo
            </a>
          ) : (
            <span className="pending-pill">Live demo URL not supplied</span>
          )}
        </div>
      </div>

      <div className="doc-grid-2">
        <article className="info-panel">
          <h4>Overview</h4>
          <p>{project.overview}</p>
        </article>
        <article className="info-panel">
          <h4>Role &amp; Contribution</h4>
          <p>{project.roleAndContribution}</p>
        </article>
        <article className="info-panel">
          <h4>Problem Statement</h4>
          <p>{project.problemStatement}</p>
        </article>
        <article className="info-panel">
          <h4>Solution</h4>
          <p>{project.solution}</p>
        </article>
      </div>

      <article className="info-panel">
        <h4>Technologies Used</h4>
        <div className="tech-badges">
          {project.technologies.map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
        </div>
      </article>

      <article className="info-panel">
        <h4>Architecture &amp; Workflow Diagram</h4>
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

      <div className="doc-grid-2">
        <article className="info-panel">
          <h4>Project Screenshots</h4>
          <p className="muted-note">{project.screenshotsStatus}</p>
        </article>
        <article className="info-panel">
          <h4>Challenges &amp; Outcomes</h4>
          <p className="muted-note">
            {project.challengesAndOutcomes || 'Verified challenges and measurable outcomes are pending documentation.'}
          </p>
        </article>
      </div>

      <div className="detail-footer-nav">
        <button type="button" className="btn-secondary" onClick={() => openSection('Projects')}>
          Back to Projects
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

