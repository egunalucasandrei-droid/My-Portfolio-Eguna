import { topVideosCollection } from '../../data/topPerformingVideos';
import { useRef } from 'react';
import Hero from './Hero';
import { About, Work } from './Work';
import Reel from './Reel';
import PortfolioAtmosphere from './PortfolioAtmosphere';
import { Stack, Experience, Gallery, Contact } from './Rest';
import { GearPreview } from '../Gear';
import { usePointerEffects } from './hooks';
import useScrollChoreography from './useScrollChoreography';
import ProfessionalSections from '../ProfessionalSections';
import './story-v5.css';
import './professional-sections.css';

export default function Home({ theme, data, actions }) {
  const root = useRef(null);
  useScrollChoreography(root);
  usePointerEffects(root);

  const { projects, techGroups, experience, certifications, gallery, profile, profileAlt, resumeHref, contact } = data;
  const byTitle = title => projects.find(project => project.title === title);
  const nolta = byTitle('NOLTA Court Booking Website');
  const others = ['NurseLy Study', 'Vitality Tracker', 'AI Chat', 'apex5000', 'Rise Fit'].map(byTitle).filter(Boolean);
  const lead = topVideosCollection;
  const reelItems = ['Hotel & Resort Promotions', 'HISTORY BEYOND', 'Mindrop Clips', 'Nico: The Animated Series', 'AI-Assisted Video Editing', 'Brand Promotional Video Edits'].map(byTitle).filter(Boolean);

  return (
    <main id="main-content" tabIndex={-1} ref={root} className="pf-main">
      <div className="hero-about-scene">
        <Hero profile={profile} profileAlt={profileAlt} onSection={actions.section} resumeHref={resumeHref} email={contact.email} />
        <About />
      </div>
      <section id="services" className="pf-section pf-section-tight rv" aria-label="Services and featured work">
        <div className="pf-container pf-professional-grid"><ProfessionalSections experience={experience} noltaProject={nolta} personalProject={byTitle('NurseLy Study')} /></div>
      </section>
      <Stack groups={techGroups} onViewAll={() => actions.view('tech')} />
      <Experience experience={experience} certifications={certifications} onPreview={actions.preview} onViewCerts={() => actions.view('certs')} />
      <div className="portfolio-chapter">
        <PortfolioAtmosphere className="chapter-atmosphere" />
        <Work nolta={nolta} others={others} onViewAll={() => actions.view('projects')} />
        <Reel lead={lead} items={reelItems} onViewAll={() => actions.view('videos')} />
      </div>
      <div className="portfolio-chapter">
        <PortfolioAtmosphere className="chapter-atmosphere" />
        <Gallery images={gallery} onPreview={actions.preview} onViewAll={() => actions.view('gallery')} />
        <section id="gear" className="pf-section pf-section-tight" aria-label="Gear and setup">
          <div className="pf-container"><GearPreview theme={theme} onViewAll={() => actions.view('gear')} /></div>
        </section>
      </div>
      <Contact email={contact.email} phone={contact.phone} phoneHref={contact.phoneHref} resumeHref={resumeHref} />
    </main>
  );
}
