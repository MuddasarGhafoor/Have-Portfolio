"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { projects, projectCategories, type Project } from '@/lib/data';
import './portfolio.css';

export default function Portfolio() {
  const [category, setCategory] = useState<string>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = category === 'All' ? projects : projects.filter((p) => p.category === category);

  // Close the popup with Escape, and stop the page behind it from scrolling.
  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <article className="portfolio" data-page="portfolio">
      <header>
        <h1 className="h2 article-title">Portfolio</h1>
      </header>

      <ul className="filter-list">
        {projectCategories.map((item) => (
          <li key={item}>
            <button
              className={`filter-btn ${category === item ? 'active' : ''}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>

      <ul className="project-list">
        {visible.map((project) => (
          <li className="project-item" key={project.slug}>
            <button
              className="project-btn"
              onClick={() => setSelected(project)}
              aria-label={`View details for ${project.title}`}
            >
              <figure className="project-img">
                <div className="project-item-icon-box">
                  <ion-icon name="eye-outline"></ion-icon>
                </div>
                <Image src={project.image} alt={project.title} width={300} height={200} />
              </figure>
              <h2 className="project-title">{project.title}</h2>
              <p className="project-category">{project.category}</p>
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <div className="modal-container" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="overlay" onClick={() => setSelected(null)}></div>

          <section className="project-modal">
            <button className="modal-close-btn" onClick={() => setSelected(null)} aria-label="Close dialog">
              <ion-icon name="close-outline"></ion-icon>
            </button>

            <figure className="modal-img">
              <Image src={selected.image} alt={selected.title} width={600} height={340} />
            </figure>

            <h2 className="h3 modal-title" id="modal-title">
              {selected.title}
            </h2>
            <p className="project-category">{selected.category}</p>
            <p className="modal-text">{selected.description}</p>

            {(selected.github || selected.live) && (
              <div className="modal-links">
                {selected.live && (
                  <a href={selected.live} className="btn primary" target="_blank" rel="noopener noreferrer">
                    <ion-icon name="open-outline"></ion-icon>
                    Live site
                  </a>
                )}
                {selected.github && (
                  <a href={selected.github} className="btn outline" target="_blank" rel="noopener noreferrer">
                    <ion-icon name="logo-github"></ion-icon>
                    Source code
                  </a>
                )}
              </div>
            )}
          </section>
        </div>
      )}
    </article>
  );
}
