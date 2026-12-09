import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { formatVideoCount, topVideos, videoBrands, videoSummary } from '../data/topPerformingVideos';

const all = 'All Videos';
const pageSize = 12;

export default function TopPerformingVideos({ theme }) {
  const [filter, setFilter] = useState(all);
  const [limit, setLimit] = useState(pageSize);
  const visible = filter === all ? topVideos : topVideos.filter(video => video.brand === filter);

  return (
    <>
      <p className="mb-6 max-w-2xl text-sm leading-relaxed">A collection of my highest-performing video edits across different travel and hospitality brands.</p>
      <dl className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {videoSummary.map(([value, label]) => (
          <div key={label} className="rounded-lg border border-[var(--line)] bg-[var(--card)] p-3">
            <dt className="text-xs text-[var(--muted)]">{label}</dt>
            <dd className="mt-1 text-lg font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mb-6 text-xs text-[var(--muted)]">Approximate public counts recorded on December 10, 2026. Private or organic analytics were not verified.</p>
      <div role="group" aria-label="Video brands" className="mb-3 flex flex-wrap gap-2">
        {[all, ...videoBrands].map(brand => (
          <button key={brand} type="button" aria-pressed={filter === brand} onClick={() => {
            setFilter(brand);
            setLimit(pageSize);
          }} className={`min-h-11 rounded-md border border-[var(--line)] px-3 py-2 text-xs font-medium transition-colors ${filter === brand ? 'bg-[var(--accent)] text-[var(--accent-ink)]' : 'bg-[var(--card)] hover:border-[var(--line-strong)]'}`}>{brand}</button>
        ))}
      </div>
      <p role="status" className="mb-4 text-xs text-[var(--muted)]">Showing {Math.min(visible.length, limit)} of {visible.length} videos</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.slice(0, limit).map(video => {
          const engagement = ['likes', 'comments', 'shares'].filter(key => video[key] != null)
            .map(key => `${formatVideoCount(video[key])} ${key}`).join(' · ');
          return <ProjectCard key={video.id} theme={theme} headingLevel="h2" project={{
            title: video.caption || video.brand,
            role: `@${video.url.split('/@')[1].split('/')[0]}`,
            type: video.brand,
            img: video.thumbnail,
            imageAlt: '',
            imageFit: 'contain',
            achievement: video.views == null ? undefined : { metric: `${formatVideoCount(video.views)} public views`, context: engagement },
            desc: video.views == null ? 'TikTok requires login to view this post.' : undefined,
            link: video.url,
            actionLabel: 'Watch on TikTok',
          }} />;
        })}
      </div>
      {limit < visible.length && <button type="button" className="pf-btn pf-btn-ghost mt-6" onClick={() => setLimit(value => value + pageSize)}>Load more videos</button>}
    </>
  );
}
