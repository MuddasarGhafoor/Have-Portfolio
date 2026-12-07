import { profile, education, experience, skills, services } from '@/lib/data';
import './about.css';

export default function About() {
  return (
    <article className="about" data-page="about">
      <header>
        <h1 className="h2 article-title">About</h1>
      </header>

      <section className="about-text">
        {profile.about.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>

      <div className="separator"></div>

      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="school-outline"></ion-icon>
          </div>
          <h2 className="section-title">Education</h2>
        </div>
        <ol className="timeline-list">
          {education.map((item, index) => (
            <li className="timeline-item" key={index}>
              <h3 className="h4 timeline-item-title">{item.title}</h3>
              <span>{item.period}</span>
              <p className="timeline-text">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="separator"></div>

      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="briefcase-outline"></ion-icon>
          </div>
          <h2 className="section-title">Experience</h2>
        </div>
        <ol className="timeline-list">
          {experience.map((item, index) => (
            <li className="timeline-item" key={index}>
              <h3 className="h4 timeline-item-title">{item.title}</h3>
              <span>{item.period}</span>
              <p className="timeline-text">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="separator"></div>

      <section className="skill">
        <h2 className="section-title">Skills</h2>
        <ul className="skills-list content-card">
          {skills.map((skill, index) => (
            <li className="skills-item" key={index}>
              <div className="title-wrapper">
                <h3 className="h5">{skill.name}</h3>
                <data value={skill.percentage}>{skill.percentage}</data>
              </div>
              <div className="skill-progress-bg">
                <div className="skill-progress-fill" style={{ width: skill.percentage }}></div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="separator"></div>

      <section className="service">
        <h2 className="section-title">Services</h2>
        <ul className="service-list">
          {services.map((service, index) => (
            <li className="service-item" key={index}>
              <div className="service-icon-box">
                {/* plain img: next/image refuses to optimise SVG without dangerouslyAllowSVG */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={service.icon} alt="" width={28} height={28} />
              </div>
              <div className="service-content-box">
                <h3 className="h4 service-item-title">{service.title}</h3>
                <p className="service-item-text">{service.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
