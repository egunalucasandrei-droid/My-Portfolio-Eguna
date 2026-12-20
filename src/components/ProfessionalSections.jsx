import { nbcn, topVideosCollection, topVideosUrl } from '../data/topPerformingVideos';
import { thumbnailFor } from '../media';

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

function SectionCard({ id, title, className, children }) {
  return (
    <section aria-labelledby={id} className={`professional-panel ${className}`}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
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
      <SectionCard id="what-i-do-heading" title="What I Do" className="professional-services">
        <div className="professional-service-grid">
          {services.map(service => (
            <article key={service.title} className="professional-service-item">
              <CapabilityIcon name={service.icon} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard id="featured-work-heading" title="Featured Work" className="professional-work">
        <div className="professional-work-list">
          {workEntries.map(work => (
            <article key={work.company} className="featured-work-item">
              <CapabilityIcon name={work.icon} />
              <div className="min-w-0">
                <h3>{work.project?.link ? <a href={work.project.link} target="_blank" rel="noopener noreferrer" aria-label={`Live Website: ${work.company} (opens in a new tab)`} className="underline-offset-4 hover:underline">{work.company}</a> : work.company}</h3>
                <p className="professional-role">{work.title}</p>
                <div className="professional-meta">
                  <span className="pf-mono">{work.period}</span>
                  {work.project?.status && <span className="professional-status">{work.project.status}</span>}
                </div>
                <p className="professional-location">{work.location}</p>
                <p>{work.description}</p>
                {work.company === nbcn && (
                  <div className="professional-video-highlight">
                    <strong>{topVideosCollection.achievement.metric}</strong>
                    <span>{topVideosCollection.achievement.context}</span>
                    <a className="pf-btn pf-btn-ghost" href={topVideosUrl}>View Top Performing Videos <span aria-hidden="true">→</span></a>
                  </div>
                )}
                {work.project?.img && <img className="professional-work-preview" src={thumbnailFor(work.project.img)} alt={work.project.imageAlt} width="640" height="360" loading="lazy" decoding="async" />}
                {work.project?.projectType && <a className="pf-textbtn" href={work.project.link} target="_blank" rel="noopener noreferrer">{work.project.actionLabel} <span aria-hidden="true">→</span></a>}
              </div>
            </article>
          ))}
        </div>
      </SectionCard>
    </>
  );
}
