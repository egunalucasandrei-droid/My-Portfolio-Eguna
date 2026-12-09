import { thumbnailFor } from '../../media';
import { SectionHead, Arrow } from './Work';
import Showcase from './Showcase';

function ReelLinks({ project }) {
  const links = project.links ?? (project.link ? [{ label: project.linkText || 'Watch', url: project.link }] : []);
  return (
    <div className="pf-links-row">
      {links.map(link => (
        <a key={link.url} href={link.url} target={link.internal ? undefined : "_blank"} rel={link.internal ? undefined : "noopener noreferrer"} aria-label={`${link.label}: ${project.title}${link.internal ? "" : " (opens in a new tab)"}`}>{link.label}<Arrow /></a>
      ))}
    </div>
  );
}

export default function Reel({ lead, items, onViewAll }) {
  return (
    <section id="reel" className="pf-section" aria-labelledby="reel-title">
      <div className="pf-container">
        <SectionHead
          index="05" kicker="Video editing"
          title={<span id="reel-title">Stories cut to hold attention.</span>}
          action={<button type="button" className="pf-textbtn" onClick={onViewAll}>Full video portfolio <span aria-hidden="true">→</span></button>}
        />

        <Showcase label="featured videos" titles={[lead.title, ...items.map(project => project.title)]}>
        <article className="pf-lead showcase-card" data-spot aria-labelledby="lead-title">
          <div className="pf-lead-media">
            <img src={thumbnailFor(lead.img)} alt={lead.imageAlt} width="1280" height="720" loading="lazy" decoding="async" />
          </div>
          <div className="pf-lead-body">
            <p className="pf-stat-label">{lead.achievement.metric}</p>
            <h3 id="lead-title">{lead.title}</h3>
            <p>{lead.desc}</p>
            <p className="pf-note">{lead.achievement.context}</p>
            <ReelLinks project={lead} />
          </div>
        </article>

          {items.map(project => (
            <article key={project.title} className="pf-reel showcase-card" data-spot>
              <div className="pf-reel-media">
                <img src={thumbnailFor(project.img)} alt={project.imageAlt || `${project.title} video thumbnail`} width="640" height="360" loading="lazy" decoding="async" />
              </div>
              <div className="pf-reel-body">
                {project.achievement ? <p className="pf-stat-label">{project.achievement.metric}</p> : project.videoCategories && <p className="pf-mono pf-cats">{project.videoCategories.join(' · ')}</p>}
                <h3>{project.title}</h3>
                <p>{project.featuredDesc || project.desc}</p>
                {project.achievement?.context && <p className="pf-note">{project.achievement.context}</p>}
                <ReelLinks project={project} />
              </div>
            </article>
          ))}
        </Showcase>
      </div>
    </section>
  );
}
