import { nbcn, topVideos, topVideosCollection, topVideosUrl } from '../data/topPerformingVideos';
import { thumbnailFor } from '../media';
import { Arrow } from './home/Work';

const services = [
  {
    title: 'Full-Stack Web Development',
    icon: 'code',
    description: 'Building responsive, functional web applications with modern frontend and backend technologies.',
  },
  {
    title: 'API & Database Integration',
    icon: 'database',
    description: 'Connecting applications with APIs, databases, and authentication services to support reliable functionality.',
  },
  {
    title: 'Short-Form Video Editing',
    icon: 'video',
    description: 'Creating engaging short-form videos, promotional content, and attention-grabbing hooks for social media.',
  },
  {
    title: 'AI Integration & Automation',
    icon: 'workflow',
    description: 'Integrating AI-powered services into applications and creative workflows to improve functionality and productivity.',
  },
  {
    title: 'Brand & Promotional Video Editing',
    icon: 'megaphone',
    description: 'Creating engaging promotional videos, product advertisements, and branded content that highlight key features and capture audience attention.',
  },
  {
    title: 'Long-Form Video & Podcast Editing',
    icon: 'video',
    description: 'Editing podcasts, interviews, and YouTube videos with smooth pacing, clean transitions, captions, and engaging storytelling.',
  },
  {
    title: '2D Animation & Animated Storytelling',
    icon: 'film',
    description: 'Producing character-driven 2D animated videos, creative stories, and engaging visual content for YouTube and social media.',
  },
];

const featuredWork = [
  {
    company: 'NOLTA Court Booking Website',
    icon: 'code',
    description: 'Developed and released a full-stack court booking platform focused on simplifying sports facility scheduling, court availability, and online reservations.',
  },
  {
    company: 'New Beginnings Creator Network',
    icon: 'video',
    description: 'Produced short-form promotional videos for hotels and resorts, researched destination highlights, created attention-grabbing hooks, and used AI-assisted editing tools to support content production.',
  },
];

const iconPaths = {
  code: 'm8 5-6 7 6 7m8-14 6 7-6 7m-3-16-2 18',
  database: 'M20 6c0 2-4 3-8 3S4 8 4 6s4-3 8-3 8 1 8 3Zm0 0v12c0 2-4 3-8 3s-8-1-8-3V6m0 6c0 2 4 3 8 3s8-1 8-3',
  video: 'M3 7h18v14H3zM3 7l3-5h15v5M9 2l-3 5m9-5-3 5m-2 4 6 3-6 3z',
  workflow: 'M3 3h6v6H3zm12 12h6v6h-6zM6 9v6a3 3 0 0 0 3 3h6m3-9V3m-3 3h6',
  megaphone: 'M3 10v4h4l12 5V5L7 10H3Zm4 4 2 7h3l-2-6M22 9v6',
  film: 'M4 3h16v18H4zM8 3v18M16 3v18M4 7h4m-4 5h4m-4 5h4M16 7h4m-4 5h4m-4 5h4',
};

function CapabilityIcon({ name }) {
  return <span className="professional-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths[name]} /></svg></span>;
}

// "51.68M combined public views" reads as a figure with its label underneath.
function Stat({ text }) {
  const split = text.indexOf(' ');
  return <p className="featured-stat"><strong>{text.slice(0, split)}</strong> <span>{text.slice(split + 1)}</span></p>;
}

function WorkMedia({ work }) {
  if (work.company === nbcn) return (
    <a className="featured-media featured-covers" href={topVideosUrl} aria-label="View Top Performing Videos">
      {topVideos.slice(0, 3).map(video => <img key={video.id} src={video.thumbnail} alt="" width="270" height="480" loading="lazy" decoding="async" />)}
    </a>
  );
  const { img, imageAlt, link } = work.project;
  return (
    <a className="featured-media" href={link} target="_blank" rel="noopener noreferrer" aria-label={`Live Website: ${work.company} (opens in a new tab)`}>
      <img src={thumbnailFor(img)} alt={imageAlt} width="1440" height="810" loading="lazy" decoding="async" />
    </a>
  );
}

function FeaturedProject({ work }) {
  const isVideoWork = work.company === nbcn;
  const action = isVideoWork
    ? { label: 'View Top Performing Videos', href: topVideosUrl }
    : { label: work.project.actionLabel || 'Live Website', href: work.project.link, target: '_blank', rel: 'noopener noreferrer' };
  const { label, ...link } = action;
  return (
    <article className="featured-work-item">
      <WorkMedia work={work} />
      <div className="featured-body">
        <p className="featured-role"><CapabilityIcon name={work.icon} />{work.title}{work.project?.status && <span className="featured-status"><span className="pf-dot" aria-hidden="true" />{work.project.status}</span>}</p>
        <h3>{work.company}</h3>
        <p className="featured-meta"><span className="pf-mono">{work.period}</span><span>{work.location}</span></p>
        <p className="featured-desc">{work.description}</p>
        {isVideoWork && <div className="featured-stats">
          <Stat text={topVideosCollection.achievement.metric} />
          <Stat text={topVideosCollection.achievement.context} />
        </div>}
        <a className="pf-btn pf-btn-primary featured-action" {...link} aria-label={link.target ? `${label}: ${work.company} (opens in a new tab)` : undefined}>
          {label} {isVideoWork ? <span aria-hidden="true">→</span> : <Arrow />}
        </a>
      </div>
    </article>
  );
}

export default function ProfessionalSections({ experience, noltaProject, personalProject }) {
  // Reuse employment details so featured dates stay consistent with the timeline.
  const workEntries = featuredWork.flatMap(work => {
    const role = experience.find(entry => entry.company === work.company);
    return role ? [{ ...role, ...work, project: work.company === noltaProject?.title ? noltaProject : undefined }] : [];
  });

  if (personalProject) {
    workEntries.push({
      company: personalProject.title, title: personalProject.role, period: personalProject.period,
      location: personalProject.location, description: personalProject.desc, icon: 'code', project: personalProject,
    });
  }

  return (
    <>
      <section aria-labelledby="what-i-do-heading" className="professional-services">
        {/* The heading fills the first cell, so seven services complete an even grid. */}
        <div className="professional-service-grid">
          <div className="professional-service-title"><h2 id="what-i-do-heading">What I Do</h2></div>
          {services.map(service => (
            <article key={service.title} className="professional-service-item">
              <CapabilityIcon name={service.icon} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured-work-heading" className="professional-work">
        <h2 id="featured-work-heading">Featured Work</h2>
        <div className="professional-work-list">
          {workEntries.map(work => <FeaturedProject key={work.company} work={work} />)}
        </div>
      </section>
    </>
  );
}
