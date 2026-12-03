import { thumbnailFor } from '../../media';
import { cloneElement } from 'react';
import MotionType from './MotionType';
import Showcase from './Showcase';
import PortfolioAtmosphere from './PortfolioAtmosphere';

const Arrow = () => <svg aria-hidden="true" className="pf-ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12 12 4M5 4h7v7" /></svg>;

export function SectionHead({ index, kicker, title, action }) {
  const animated = ['01', '02', '03', '04', '05', '06'].includes(index);
  const text = typeof title === 'string' ? title : title.props.children;
  const display = animated ? <MotionType text={text} /> : null;
  return (
    <div className="pf-section-head rv">
      <div>
        <p className="pf-kicker"><span className="pf-mono">{index}</span> {kicker}</p>
        <h2 aria-label={animated ? text : undefined}>{animated ? (typeof title === 'string' ? display : cloneElement(title, {}, display)) : title}</h2>
      </div>
      {action}
    </div>
  );
}

const developer = [
  'Full-stack web applications',
  'API & database integration',
  'Authentication & application security',
  'AI integration',
];
const editor = [
  'Short-form & social video',
  'Hotel, resort & brand promotions',
  'Long-form, podcast & interview editing',
  '2D animation & storytelling',
];

export function About() {
  return (
    <section id="about" className="pf-section" aria-labelledby="about-title">
      <PortfolioAtmosphere className="about-atmosphere" />
      <div className="pf-container">
        <SectionHead index="01" kicker="About" title={<span id="about-title">Creativity and engineering, in one workflow.</span>} />
        <div className="pf-about">
          <div className="pf-prose rv">
            <p>I'm an Information Technology student specializing in Cybersecurity, with over 5 years of experience in video editing and 2 years in web development. I specialize in short-form video editing, talking-head videos, 2D animation, promotional content, and social media storytelling, while also developing responsive and functional web applications.</p>
            <p>My experience includes full-stack development, database management, API integration, UI/UX design, and digital content creation. I've worked with local and international clients, producing hotel and resort promotions, creating attention-grabbing hooks, and transforming raw footage into engaging visual stories.</p>
            <p>I'm passionate about combining creativity and technology to deliver high-quality digital experiences. I'm continuously developing my technical and creative skills, exploring new animation techniques, and learning how to integrate AI tools into my workflows to improve efficiency, streamline production, and enhance the quality of my work.</p>
          </div>
          <div className="pf-tracks rv" style={{ '--i': 1 }}>
            <div className="pf-track" data-spot>
              <h3><span className="pf-mono">DEV</span> Developer</h3>
              <ul>{developer.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="pf-track" data-spot>
              <h3><span className="pf-mono">EDIT</span> Video Editor</h3>
              <ul>{editor.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectLinks({ project }) {
  const links = project.links ?? [
    ...(project.link ? [{ label: project.category === 'web' ? 'Live Website' : project.actionLabel || (project.category === 'uiux' ? 'View design' : 'Open'), url: project.link }] : []),
    ...(project.github ? [{ label: 'GitHub', url: project.github }] : []),
  ];
  return (
    <div className="pf-links-row">
      {links.map(link => (
        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label}: ${project.title} (opens in a new tab)`}>{link.label}<Arrow /></a>
      ))}
    </div>
  );
}

export function Work({ nolta, others, onViewAll }) {
  return (
    <section id="work" className="pf-section" aria-labelledby="work-title">
      <div className="pf-container">
        <SectionHead
          index="04" kicker="Selected projects"
          title={<span id="work-title">Things I've built.</span>}
          action={<button type="button" className="pf-textbtn" onClick={onViewAll}>All projects <span aria-hidden="true">→</span></button>}
        />

        <Showcase label="featured projects" titles={[nolta.title, ...others.map(project => project.title)]}>
        <article className="pf-case showcase-card" data-spot aria-labelledby="case-nolta">
          <a className="pf-case-media" href={nolta.link} target="_blank" rel="noopener noreferrer" aria-label={`Live Website: ${nolta.title} (opens in a new tab)`}>
            <img src={thumbnailFor(nolta.img)} alt={nolta.imageAlt} width="1440" height="810" loading="lazy" decoding="async" />
            <span className="pf-chip-live"><span className="pf-dot" aria-hidden="true" /> {nolta.status}</span>
          </a>
          <div className="pf-case-body">
            <p className="pf-mono pf-role-label">{nolta.role}</p>
            <h3 id="case-nolta">{nolta.title}</h3>
            <p>{nolta.desc}</p>
            <dl className="pf-facts">
              <div><dt>Role</dt><dd>{nolta.role}</dd></div>
              <div><dt>Type</dt><dd>{nolta.type}</dd></div>
              <div><dt>Focus</dt><dd>Scheduling · availability · online reservations</dd></div>
            </dl>
            <ul className="pf-tags" aria-label="Technologies">{nolta.tech.map(item => <li key={item}>{item}</li>)}</ul>
            <ProjectLinks project={nolta} />
          </div>
        </article>

          {others.map(project => (
            <article key={project.title} className="pf-card showcase-card" data-spot>
              <div className="pf-card-media">
                <img src={thumbnailFor(project.img)} alt={project.imageAlt || `${project.title} project screenshot`} width="640" height="360" loading="lazy" decoding="async" />
              </div>
              <div className="pf-card-body">
                <p className="pf-mono pf-role-label">{project.featuredLabel ?? project.role}</p>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <ul className="pf-tags" aria-label={`${project.title} technologies`}>{project.tech.map(item => <li key={item}>{item}</li>)}</ul>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </Showcase>
      </div>
    </section>
  );
}

export { Arrow };
