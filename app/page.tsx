import { email, experience, github, cv, work, workbenchDemo } from "./components/content";
import { SiteNav } from "./components/nav";
import { Walkthrough } from "./components/walkthrough";

export default function Home() {
  const [hiro, ...otherWork] = work;
  return (
    <>
      <SiteNav home />
      <main id="content" tabIndex={-1}>
        <section className="shell hero" data-enter>
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-mark" /> Software Engineering Team Lead</p>
            <h1>Matias Heredia</h1>
            <p className="hero-lede">I build AI agents and SaaS products and lead the teams that ship them.</p>
            <div className="actions">
              <a className="button primary" href="#work">View selected work <span aria-hidden="true">↓</span></a>
              <a className="button secondary" href={cv} download="matias-heredia-cv.pdf">Download CV <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-detail">
            <div className="hero-location">
              <p>Montevideo, Uruguay</p>
              <p>Working across the Americas</p>
            </div>
            <a href={github}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="shell section" id="work" aria-labelledby="work-heading">
          <div className="section-heading">
            <h2 id="work-heading">Selected work</h2>
          </div>
          <article className="feature">
            <div className="feature-copy">
              <p className="eyebrow">{hiro.label}</p>
              <h3>{hiro.title}</h3>
              <p className="feature-lede">{hiro.headline}</p>
              <p className="feature-summary">{hiro.summary}</p>
              <a className="text-link" href={`/work/${hiro.slug}/`}>Read the Hiro AI case study <span aria-hidden="true">↗</span></a>
            </div>
            <Walkthrough />
          </article>
          <div className="project-grid">
            {otherWork.map((item) => (
              <article className="project" key={item.slug}>
                <p className="eyebrow">{item.label}</p>
                <h3><a href={`/work/${item.slug}/`}>{item.title}<span aria-hidden="true">↗</span></a></h3>
                <p className="project-summary">{item.summary}</p>
                {item.slug === "agent-workbench" && workbenchDemo ? <a className="text-link" href={workbenchDemo}>Try Agent Workbench ↗</a> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="shell section" id="experience" aria-labelledby="experience-heading">
          <div className="section-heading"><h2 id="experience-heading">Experience</h2></div>
          <ol className="timeline">
            {experience.map((role) => (
              <li key={role.dates}>
                <p className="timeline-date">{role.dates}</p>
                <div>
                  <h3>{"case" in role ? <a href={`/work/${role.case}/`}>{role.company}<span aria-hidden="true"> ↗</span></a> : role.company}</h3>
                  <p className="timeline-role">{role.role}</p>
                </div>
                <p className="timeline-description">{role.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="shell contact-inner">
            <h2 id="contact-heading">Let’s talk.</h2>
            <div className="actions">
              <a className="button primary" href={`mailto:${email}`}>Email me <span aria-hidden="true">↗</span></a>
              <a className="button secondary" href={github}>View GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="shell footer"><span>Matias Heredia</span><a href={cv} download="matias-heredia-cv.pdf">Download CV <span aria-hidden="true">↓</span></a></footer>
    </>
  );
}
