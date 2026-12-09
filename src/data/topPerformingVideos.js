import videos from './top-performing-videos.json';

export const topVideosView = 'top-performing-videos';
export const topVideosUrl = `#view/${topVideosView}`;
export const nbcn = 'New Beginnings Creator Network';
export const topVideos = videos;
export const videoBrands = ['Oceanfront Stays', 'Olivia Family Getaways', 'Ryan Vacation Vibes', 'Mia Boutique Stays'];
const counted = videos.filter(video => video.views != null);
const totalViews = counted.reduce((sum, video) => sum + video.views, 0);
const millionPlus = counted.filter(video => video.views > 1_000_000).length;
const number = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 2 });
export const formatVideoCount = value => value >= 1_000_000 && value % 10_000 === 0
  ? number.format(value)
  : value.toLocaleString('en');
export const videoSummary = [
  [number.format(totalViews), 'Combined public views'],
  [counted.length, 'Videos with recorded views'],
  [millionPlus, 'Videos above 1M views'],
  [formatVideoCount(Math.max(...counted.map(video => video.views))), 'Highest recorded public views'],
];

export const topVideosCollection = {
  title: 'Top Performing Videos',
  category: 'video',
  videoCategories: ['Video Editing', 'Short-Form', 'Promotional Content'],
  desc: 'My highest-performing promotional edits across multiple travel and hospitality brands, showcasing my work in creative direction, storytelling, audience retention, and short-form video production.',
  img: videos.find(video => video.thumbnail)?.thumbnail,
  imageAlt: 'Original TikTok cover from the Top Performing Videos collection',
  type: 'Video collection',
  achievement: {
    metric: `${number.format(totalViews)} combined public views`,
    context: `${millionPlus} videos above 1M views`,
  },
  links: [{ label: 'View Collection', url: topVideosUrl, internal: true }],
};
