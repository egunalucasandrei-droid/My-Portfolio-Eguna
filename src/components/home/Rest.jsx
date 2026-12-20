import { nbcn, topVideosUrl } from '../../data/topPerformingVideos';
import { useEffect, useMemo, useRef, useState } from 'react';
import { thumbnailFor } from '../../media';
import { SectionHead, Arrow } from './Work';
import TechMarquee from './TechMarquee';
import MotionType from './MotionType';
import GalleryFilmstrip from './GalleryFilmstrip';

export function Stack({ groups, onViewAll }) {
  const marquee = useMemo(() => [...new Set(groups.flatMap(group => group.tools.map(tool => group.toolLabels?.[tool] ?? tool)))], [groups]);
  return (
    <section id="stack" className="pf-section" aria-labelledby="stack-title">
      <div className="pf-container">
        <SectionHead
          index="02" kicker="Tech stack"
          title={<span id="stack-title">Tools I work with.</span>}
          action={<button type="button" className="pf-textbtn" onClick={onViewAll}>Full stack <span aria-hidden="true">→</span></button>}
        />
        <div className="pf-stack">
          {groups.map((group, index) => (
            <div key={group.category} className="pf-stack-row rv" data-spot style={{ '--i': index % 4 }}>
              <h3 className="pf-mono">{group.label ?? group.category}</h3>
              <ul>{group.tools.map(tool => <li key={tool} title={group.toolLabels?.[tool] ? tool : undefined}>{group.toolLabels?.[tool] ?? tool}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <TechMarquee names={marquee} />
    </section>
  );
}

const education = [
  { title: 'Bachelor of Science in Information Technology', detail: 'Specialization in Cybersecurity', place: 'Far Eastern University Diliman', period: '2024 – 2028 (Expected)' },
  { title: 'General Academic Strand', place: "King's Montessori School", period: '2020 – 2024 (With Honors)' },
  { title: 'High School', place: 'San Bartolome High School', period: '2016 – 2020 (With Honors)' },
];

export function Experience({ experience, certifications, onPreview, onViewCerts }) {
  return (
    <section id="experience" className="pf-section" aria-labelledby="exp-title">
      <div className="pf-container">
        <SectionHead index="03" kicker="Work & study" title={<span id="exp-title">Experience</span>} />
        <div className="pf-exp-grid">
          <ol className="pf-timeline" data-timeline>
            {experience.map((entry, index) => (
              <li key={`${entry.title}-${entry.company}`} data-timeline-entry className="rv" style={{ '--i': index % 3 }}>
                <span data-timeline-marker className={`pf-marker ${entry.current ? 'is-current' : ''}`} aria-hidden="true" />
                <div className="pf-tl-head">
                  <h3>{entry.title}</h3>
                  <span className="pf-mono">{entry.period}</span>
                </div>
                <p className="pf-tl-company">{entry.company}{entry.location && <span> · {entry.location}</span>}</p>
                {entry.company === nbcn && <a className="pf-textbtn" href={topVideosUrl}>View Top Performing Videos <span aria-hidden="true">→</span></a>}
              </li>
            ))}
          </ol>

          <div className="pf-side">
            <div className="pf-panel rv">
              <h3 className="pf-panel-title">Education</h3>
              <ul className="pf-edu">
                {education.map(item => (
                  <li key={item.title}>
                    <h4>{item.title}</h4>
                    {item.detail && <p>{item.detail}</p>}
                    <p>{item.place}</p>
                    <span className="pf-mono">{item.period}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pf-panel rv" style={{ '--i': 1 }}>
              <div className="pf-panel-row">
                <h3 className="pf-panel-title">Certifications</h3>
                <button type="button" className="pf-textbtn" onClick={onViewCerts}>View all <span aria-hidden="true">→</span></button>
              </div>
              <ul className="pf-certs">
                {certifications.slice(0, 3).map(cert => (
                  <li key={cert.title}>
                    <button type="button" onClick={event => cert.pdf ? window.open(cert.pdf, '_blank', 'noopener,noreferrer') : onPreview(cert.image, cert.title, event.currentTarget)} aria-label={`View certificate: ${cert.title}, ${cert.issuer}`}>
                      <img src={thumbnailFor(cert.image)} alt="" width="64" height="48" loading="lazy" decoding="async" />
                      <span><strong>{cert.title}</strong><small>{cert.issuer}</small></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery({ images, onPreview, onViewAll }) {
  return (
    <section id="gallery" className="pf-section pf-section-tight" aria-labelledby="gal-title">
      <div className="pf-container">
        <div className="pf-section-head rv">
          <div><p className="pf-kicker"><span className="pf-mono">06</span> Gallery</p><h2 id="gal-title" aria-label="Behind the lens."><MotionType text="Behind the lens." /></h2></div>
          <button type="button" className="pf-textbtn" onClick={onViewAll}>All photos <span aria-hidden="true">→</span></button>
        </div>
        <GalleryFilmstrip images={images} onPreview={onPreview} />
      </div>
    </section>
  );
}

const socials = [
  { label: 'GitHub', href: 'https://github.com/egunalucasandrei-droid' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lucas-andrei-eguna-521b7530a/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@LucasAndrei-Creatives' },
  { label: 'Instagram', href: 'https://www.instagram.com/c4znu' },
  { label: 'Facebook', href: 'https://www.facebook.com/lucasandrei.eguna.7' },
  { label: 'WhatsApp', href: 'https://wa.me/639465685471' },
  { label: 'Mindrop YouTube', href: 'https://www.youtube.com/@mindropdaily/shorts' },
  { label: 'Mindrop TikTok', href: 'https://www.tiktok.com/@mindrop.clips' },
  { label: 'Nico YouTube', href: 'https://www.youtube.com/@ItsNicoAnimated' },
  { label: 'Nico TikTok', href: 'https://www.tiktok.com/@itsnico.animated' },
];

export function Contact({ email, phone, phoneHref, resumeHref }) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef();
  useEffect(() => () => clearTimeout(resetTimer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch { window.location.href = `mailto:${email}`; }
  };
  return (
    <section id="contact" className="pf-section pf-contact" aria-labelledby="contact-title">
      <div className="pf-container">
        <p className="pf-kicker rv"><span className="pf-mono">07</span> Contact</p>
        <h2 id="contact-title" className="pf-contact-title rv" aria-label="Let's Work Together"><MotionType text="Let's Work Together" /></h2>
        <p className="pf-contact-support rv">Have a project, collaboration, or opportunity in mind? Feel free to reach out.</p>
        <div className="pf-contact-actions rv" style={{ '--i': 1 }}>
          <a className="pf-btn pf-btn-primary" href={`mailto:${email}`}><span>Email me</span><Arrow /></a>
          <button type="button" className="pf-btn pf-btn-ghost" onClick={copy}><span>{copied ? 'Copied ✓' : 'Copy email'}</span></button>
          <a className="pf-btn pf-btn-quiet" href={resumeHref} target="_blank" rel="noopener noreferrer"><span>Resume</span></a>
          <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
        </div>
        <p className="pf-contact-line rv" style={{ '--i': 2 }}>
          <a href={`mailto:${email}`}>{email}</a>
          <span aria-hidden="true">·</span>
          <a href={phoneHref}>{phone}</a>
          <span aria-hidden="true">·</span>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`} target="_blank" rel="noopener noreferrer">Open in Gmail</a>
        </p>
        <ul className="pf-socials rv" style={{ '--i': 3 }}>
          {socials.map(item => (
            <li key={item.label}><a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.label} (opens in a new tab)`}>{item.label}<Arrow /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
