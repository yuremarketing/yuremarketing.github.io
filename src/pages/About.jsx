import React, { useEffect, useState } from 'react';

const RESUME_URL = '/resume.json';

function getInitials(fullName) {
  return String(fullName || '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function About() {
  const [resume, setResume] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(RESUME_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`resume.json respondeu ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (active) setResume(data);
      })
      .catch(() => {
        if (active) setLoadFailed(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main id="main-content" tabIndex={-1} className="about-page container animate-fade-in">
      <h1 className="about-title fn-header">01. sobre_mim()</h1>

      {loadFailed && (
        <p className="glass-panel about-card about-error">
          Não consegui carregar o currículo agora. Fale direto comigo pelo{' '}
          <a href="https://wa.me/5561994085093" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>{' '}
          ou e-mail <a href="mailto:yure.mark@gmail.com">yure.mark@gmail.com</a>.
        </p>
      )}

      {!resume && !loadFailed && <p className="about-loading">Carregando currículo…</p>}

      {resume && (
        <>
          <section className="glass-panel about-card about-profile">
            <div className="profile-avatar" aria-hidden="true">
              {getInitials(resume.fullName)}
            </div>
            <div className="profile-info">
              <h2 className="profile-name">{resume.fullName}</h2>
              <p className="profile-title">{resume.title}</p>
              <p className="profile-meta">
                {resume.location}
                {resume.availability ? ` · ${resume.availability}` : ''}
              </p>
              <p className="about-bio">{resume.summary}</p>

              <div className="profile-actions">
                <a
                  href={resume.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-profile btn-profile-primary"
                >
                  WhatsApp
                </a>
                <a href={`mailto:${resume.links.email}`} className="btn-profile">
                  E-mail
                </a>
                <a href={resume.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-profile">
                  LinkedIn
                </a>
                <a href={resume.links.github} target="_blank" rel="noopener noreferrer" className="btn-profile">
                  GitHub
                </a>
                <button type="button" onClick={() => window.print()} className="btn-profile btn-profile-print">
                  Baixar / Imprimir CV
                </button>
              </div>
            </div>
          </section>

          <section className="glass-panel about-card">
            <h2 className="about-section-title fn-header">02. experiencia_profissional()</h2>
            <ol className="timeline">
              {resume.experience.map((item) => (
                <li key={`${item.company}-${item.role}`} className="timeline-item">
                  <div className="timeline-header">
                    <h3>{item.role}</h3>
                    <span className="timeline-company">{item.company}</span>
                    {item.period && <span className="timeline-period">{item.period}</span>}
                  </div>
                  <ul className="timeline-highlights">
                    {item.highlights.map((highlight, index) => (
                      <li
                        key={highlight}
                        className={item.featured?.includes(index) ? 'highlight-featured' : undefined}
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          {resume.projects?.length > 0 && (
            <section className="glass-panel about-card">
              <h2 className="about-section-title fn-header">03. projetos()</h2>
              <ul className="projects-list">
                {resume.projects.map((project) => (
                  <li key={project.name} className="project-item">
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.howBuilt && <p className="project-how">{project.howBuilt}</p>}
                    {project.stack?.length > 0 && (
                      <ul className="project-stack" aria-label={`Stack de ${project.name}`}>
                        {project.stack.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="glass-panel about-card">
            <h2 className="about-section-title fn-header">04. stack_tecnologica()</h2>
            <div className="skills-grid">
              {resume.skills.map((group) => (
                <div key={group.category} className="skills-group">
                  <h3>{group.category}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="glass-panel about-card">
            <h2 className="about-section-title fn-header">05. formacao_e_certificacoes()</h2>
            <ul className="education-list">
              {resume.education.map((edu) => (
                <li key={edu.institution}>
                  <strong>{edu.degree}</strong> — {edu.institution}, {edu.year}
                </li>
              ))}
              {resume.certifications.map((cert) => (
                <li key={cert.name}>
                  <strong>{cert.name}</strong> — {cert.year}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <style>{`
        .about-page {
          padding-top: 3rem;
          padding-bottom: 4rem;
          max-width: 860px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .about-title {
          font-size: 2.2rem;
          font-weight: 800;
        }

        .about-loading,
        .about-error {
          font-size: 1rem;
          opacity: 0.85;
        }

        .about-error {
          padding: 1.5rem;
        }

        .about-card {
          padding: 2rem;
        }

        .about-section-title {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 1.4rem;
        }

        .about-profile {
          display: flex;
          gap: 1.6rem;
          align-items: flex-start;
          flex-wrap: wrap;
        }

        .profile-avatar {
          flex-shrink: 0;
          width: 84px;
          height: 84px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-size: 1.6rem;
          font-weight: 800;
          color: #ffffff;
          background: var(--accent-color);
        }

        .profile-info {
          flex: 1;
          min-width: 240px;
        }

        .profile-name {
          font-size: 1.5rem;
          font-weight: 800;
        }

        .profile-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--accent-color);
          margin-top: 0.2rem;
        }

        .profile-meta {
          font-size: 0.9rem;
          opacity: 0.75;
          margin-top: 0.3rem;
        }

        .about-bio {
          font-size: 1rem;
          line-height: 1.6;
          opacity: 0.9;
          margin-top: 1rem;
        }

        .profile-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-top: 1.4rem;
        }

        .btn-profile {
          display: inline-flex;
          align-items: center;
          padding: 0.6rem 1.1rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--card-border);
          font-size: 0.9rem;
          font-weight: 600;
          transition: color var(--transition-fast), border-color var(--transition-fast);
        }

        .btn-profile:hover {
          color: var(--accent-color);
          border-color: var(--accent-color);
        }

        .btn-profile-primary {
          background: var(--accent-color);
          color: #ffffff;
          border-color: var(--accent-color);
        }

        .btn-profile-primary:hover {
          color: #ffffff;
          opacity: 0.92;
        }

        .btn-profile-print {
          font-family: inherit;
        }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: 1.4rem;
          list-style: none;
        }

        .timeline-item {
          padding-left: 1.1rem;
          border-left: 2px solid var(--card-border);
        }

        .timeline-header {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .timeline-header h3 {
          font-size: 1.05rem;
          font-weight: 700;
        }

        .timeline-company {
          font-weight: 600;
          color: var(--accent-color);
        }

        .timeline-period {
          font-size: 0.85rem;
          opacity: 0.7;
          margin-left: auto;
        }

        .timeline-highlights {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          padding-left: 1.1rem;
          font-size: 0.92rem;
          line-height: 1.5;
          opacity: 0.9;
        }

        .timeline-highlights li.highlight-featured {
          color: var(--highlight-color);
          font-weight: 600;
          opacity: 1;
        }

        .timeline-highlights li.highlight-featured::marker {
          color: var(--highlight-color);
        }

        .projects-list {
          display: flex;
          flex-direction: column;
          gap: 1.4rem;
          list-style: none;
        }

        .project-item {
          padding-left: 1.1rem;
          border-left: 2px solid var(--highlight-color);
        }

        .project-item h3 {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--highlight-color);
          margin-bottom: 0.35rem;
        }

        .project-description,
        .project-how {
          font-size: 0.92rem;
          line-height: 1.5;
          opacity: 0.9;
        }

        .project-how {
          margin-top: 0.35rem;
        }

        .project-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          list-style: none;
          margin-top: 0.6rem;
        }

        .project-stack li {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          padding: 0.25rem 0.55rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--card-border);
          opacity: 0.9;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.4rem;
        }

        .skills-group h3 {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 0.6rem;
        }

        .skills-group ul {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          list-style: none;
        }

        .skills-group li {
          font-size: 0.82rem;
          padding: 0.3rem 0.6rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--card-border);
          opacity: 0.9;
        }

        .education-list {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          list-style: none;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        @media print {
          .about-page {
            max-width: 100%;
            padding: 0;
          }

          .btn-profile-print {
            display: none;
          }

          .glass-panel {
            backdrop-filter: none;
            box-shadow: none;
            border: none;
          }
        }
      `}</style>
    </main>
  );
}
