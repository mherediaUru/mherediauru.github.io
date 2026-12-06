import { email, experience, expertise, github, cv, work, workbenchDemo } from "./components/content";
import { SiteNav } from "./components/nav";

const impact = [
  { value: "10+", label: "Years building full-stack products" },
  { value: "6", label: "Senior engineers I lead at Ambassador" },
  { value: "20M+", label: "Monthly users supported after the team’s AWS migration" },
] as const;

export default function Home() {
  return (
    <>
      <SiteNav home />
      <main id="content" tabIndex={-1}>
        <section className="shell hero" data-enter aria-labelledby="profile-heading">
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-mark" /> Software Engineering Team Lead</p>
            <h1 id="profile-heading">Matias Heredia</h1>
            <p className="hero-lede">I lead engineering teams and build full-stack SaaS products and AI agents that ship to production.</p>
            <p className="hero-location">Montevideo, Uruguay <span aria-hidden="true">·</span> Working across the Americas</p>
            <div className="actions">
              <a className="button primary" href={cv} download="matias-heredia-cv.pdf">Download CV <span aria-hidden="true">↓</span></a>
              <a className="button secondary" href="#experience">View experience <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-detail">
            <p className="eyebrow">Currently at Ambassador Software</p>
            <dl className="impact">
              {impact.map(({ value, label }) => (
                <div key={value}><dt>{value}</dt><dd>{label}</dd></div>
              ))}
            </dl>
          </div>
          <nav className="hero-projects" aria-label="Featured projects">
            <span className="hero-projects-label">Selected projects</span>
            <ul>
              {work.map(({ slug, title }) => (
                <li key={slug}><a href={`/work/${slug}/`}>{slug === "ambassador" ? "AWS migration" : title}<span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </nav>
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
                <div className="timeline-description">
                  <p>{role.description}</p>
                  {"highlights" in role && <ul>{role.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
                </div>
              </li>
            ))}
          </ol>
          <div className="credentials">
            <section aria-labelledby="expertise-heading">
              <h3 id="expertise-heading">Core expertise</h3>
              <dl className="expertise">
                {expertise.map(({ area, details }) => <div key={area}><dt>{area}</dt><dd>{details}</dd></div>)}
              </dl>
            </section>
            <section aria-labelledby="education-heading">
              <h3 id="education-heading">Education &amp; languages</h3>
              <p><strong>Bachelor’s Degree in Software Engineering</strong><br />Universidad de la República, 2019</p>
              <p>English (advanced) · Spanish (native)</p>
            </section>
          </div>
        </section>

        <section className="shell section" id="work" aria-labelledby="work-heading">
          <div className="section-heading"><h2 id="work-heading">Selected work</h2></div>
          <div className="project-grid">
            {work.map((item) => (
              <article className="project" key={item.slug}>
                <p className="eyebrow">{item.label}</p>
                <h3><a href={`/work/${item.slug}/`}>{item.title}<span aria-hidden="true">↗</span></a></h3>
                <p className="project-summary">{item.summary}</p>
                {item.slug === "agent-workbench" && <a className="text-link" href={workbenchDemo}>Watch the workflow replay <span aria-hidden="true">↗</span></a>}
              </article>
            ))}
          </div>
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
