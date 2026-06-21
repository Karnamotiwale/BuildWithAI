import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import { PROJECTS } from '../../constants/data';
import './Portfolio.css';

function ProjectCard({ week, icon, title, desc, tags }) {
  const reveal = useReveal();

  return (
    <div ref={reveal.ref} className={`${reveal.revealClass} project-card`}>
      <div className="project-card__week">{week}</div>
      <div className="project-card__icon" aria-hidden="true">{icon}</div>
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__desc">{desc}</p>
      <div className="project-card__tags" aria-label="Skills covered">
        {tags.map((tag) => (
          <span key={tag} className="project-card__tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}

function Portfolio() {
  const labelReveal = useReveal();
  const headReveal  = useReveal();
  const noteReveal  = useReveal();

  return (
    <section id="portfolio" className="portfolio" aria-label="Student portfolio projects">
      <div className="container">
        <span ref={labelReveal.ref} className={`${labelReveal.revealClass} section-label`}>Student Portfolio</span>
        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} section-headline`}>
          By the End of this session, Your Child Will Have Built Portfolio Website.
        </h2>

        <div className="portfolio__grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        <p ref={noteReveal.ref} className={`${noteReveal.revealClass} portfolio__note`}>
          All projects are hosted live online.{' '}
          <strong>Your child can share the link with anyone</strong> — teachers, friends, or future employers.
        </p>
      </div>
    </section>
  );
}

export default Portfolio;
