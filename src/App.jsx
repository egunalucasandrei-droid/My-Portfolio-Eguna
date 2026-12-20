import { topVideosView } from './data/topPerformingVideos';
import TopPerformingVideos from './components/TopPerformingVideos';
import { fullMotion } from './motionPreference';
import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import ProjectCard from './components/ProjectCard';
import TechCategory from './components/TechCategory';
import VideoPortfolio from './components/VideoPortfolio';
import ImageModal from './components/ImageModal';
import { thumbnailFor } from './media';
import videoThumbnails from './videoThumbnails';
import usePortfolioMotion from './usePortfolioMotion';
import MotionDebug from './components/MotionDebug';
import { GearPage } from './components/Gear';
import Nav from './components/home/Nav';
import Home from './components/home/Home';
import LightTrails from './components/home/LightTrails';
import cert1 from './images/Introduction to Network Defense certificate.png';
import cert2 from './images/Introduction to Networks Certificate.png';
import cert3 from './images/HTML certificate.png';
import cert4 from './images/Introduction to Data Science Certificate_Eguna.png';
import cert5 from './images/AI fundamentals IBM skillsbuild certificate_Eguna.png';
import ccstNetworking from './images/cisco-ccst-networking.webp';
import ccnaEnterprise from './images/ccna-enterprise-networking-security-automation.webp';
import figma1 from './images/Figma1.png';
import figma2 from './images/figma2.png';
import figma3 from './images/figma3.png';
import figma4 from './images/figma4.png';
import aiChat from './images/AI Chat.png';
import Vitality from './images/Vitality.png';
import apex5000 from './images/apex5000.png';
import noltaImage from './images/nolta.png';
import me1 from './images/me1.png';
import me2 from './images/me2.png';
import me3 from './images/me3.png';
import me4 from './images/me4.png';
import me5 from './images/me5.png'; 

import profileImg from './images/profile no background.png';
import profileSigma from './images/profile sigma transparent.png';
import resumeDoc from './images/My Resume.jpg';

const certifications = [
  {
    title: 'CCNA: Enterprise Networking, Security, and Automation',
    issuer: 'Cisco',
    image: ccnaEnterprise,
    pdf: '/certificates/ccna-enterprise-networking-security-automation.pdf',
    issued: 'December 3, 2026',
    recipient: 'Lucas Andrei Eguna',
    credentialType: 'Certificate of Course Completion',
    category: 'Networking & Cybersecurity',
    description: 'Completed the Cisco Networking Academy course covering enterprise networking, network security, scalable network architectures, routing protocols, and network automation.',
  },
  {
    title: "Cisco Certified Support Technician (CCST) Networking",
    issuer: "Cisco",
    image: ccstNetworking,
  },
  { title: "Introduction to Network Defense", issuer: "Cisco", image: cert1 },
  { title: "Introduction to Networks", issuer: "Cisco", image: cert2 },
  { title: "AI Fundamentals IBM Skill Build", issuer: "Cisco", image: cert5 },
  { title: "HTML Developer", issuer: "W3schools", image: cert3 },
  { title: "Introduction to Data Science", issuer: "Cisco", image: cert4 },
];

const creativeToolGroups = [
  { label: 'Video Editing', tools: ['CapCut', 'Adobe Premiere Pro', 'DaVinci Resolve', 'Short-Form Video Editing', 'AI-Assisted Video Editing'] },
  { label: 'Motion Graphics & 3D', tools: ['Blender', 'Remotion'] },
  { label: 'Graphic Design & UI/UX', tools: ['Figma', 'Canva', 'Adobe Photoshop'] },
  { label: 'AI Video Generation', tools: ['Higgsfield', 'Runway', 'OpenArt', 'MiniMax', 'Jimeng AI'] },
  { label: 'AI Image Generation', tools: ['Nano Banana (Google Gemini)'] },
  { label: 'AI Creative Workflow', tools: ['Claude', 'ChatGPT', 'Claude Code'] },
  { label: 'Automation & Production', tools: ['MCP Integrations', 'GitHub Skills', 'FFmpeg'] },
];

const techStack = [
  { category: "Programming Languages", tools: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'PHP', 'Python (Basic)', 'SQL'] },
  { category: "Front-End Development", tools: ['React.js', 'Next.js', 'Tailwind CSS', 'Responsive Web Design', 'Component-Based Architecture'] },
  { category: "Back-End Development", tools: ['Node.js', 'Express.js', 'NestJS', 'Laravel', 'CodeIgniter', 'REST API Integration', 'JWT Authentication', 'Server-Side Validation', 'WebSockets'] },
  { category: "Databases & Authentication", tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase', 'Supabase Auth', 'Database Design', 'Prisma ORM'] },
  { category: "API & Security", tools: ['RESTful API Design', 'API Testing', 'Webhooks'] },
  {
    category: "Cybersecurity & Application Security",
    tools: ['OWASP Top 10', 'Web Application Security', 'Authentication & Authorization', 'Role-Based Access Control (RBAC)', 'Password Hashing', 'SQL Injection Prevention', 'Cross-Site Scripting (XSS) Prevention', 'HTTPS & TLS', 'API Security', 'Network Security Fundamentals'],
  },
  { category: "Development & Deployment", tools: ['Git', 'GitHub', 'Visual Studio Code', 'Vercel', 'Hostinger', 'Resend', 'Render', 'Cloudflare', 'CI/CD', 'GitHub Actions', 'VPS Hosting', 'VPS Management', 'XAMPP'] },
  { category: "Testing & Developer Tools", tools: ['Postman', 'Chrome DevTools', 'ESLint'] },
  { category: "Design & Video Editing Tools", groups: creativeToolGroups, tools: creativeToolGroups.flatMap(group => group.tools) },
  {
    category: "AI Integration",
    tools: ['Google AI Studio', 'Gemini API', 'OpenAI API', 'AI Agent Development', 'AI Chatbot Development', 'LLM Integration', 'AI API Integration', 'Prompt Engineering'],
  },
];

const featuredTechSelection = [
  { category: 'Programming Languages', tools: ['JavaScript', 'TypeScript', 'PHP', 'SQL', 'Python (Basic)'] },
  { category: 'Front-End Development', tools: ['React.js', 'Next.js', 'Tailwind CSS'] },
  { category: 'Back-End Development', tools: ['Node.js', 'NestJS', 'Laravel', 'CodeIgniter'] },
  { category: 'Databases & Authentication', label: 'Databases', tools: ['PostgreSQL', 'MySQL', 'Supabase'] },
  {
    category: 'Cybersecurity & Application Security',
    label: 'Cybersecurity',
    tools: ['OWASP Top 10', 'Web Application Security', 'Role-Based Access Control (RBAC)', 'API Security'],
    toolLabels: { 'Role-Based Access Control (RBAC)': 'RBAC' },
  },
  { category: 'Development & Deployment', tools: ['Git', 'GitHub', 'Vercel', 'Cloudflare', 'VPS Hosting'] },
  { category: 'AI Integration', tools: ['Gemini API', 'OpenAI API', 'AI Agent Development'] },
  {
    category: 'Design & Video Editing Tools',
    tools: ['CapCut', 'Adobe Premiere Pro', 'DaVinci Resolve', 'Blender', 'Higgsfield', 'Runway', 'OpenArt', 'Nano Banana (Google Gemini)', 'MiniMax', 'Jimeng AI'],
    toolLabels: { 'Nano Banana (Google Gemini)': 'Nano Banana' },
  },
];

const featuredTechStack = featuredTechSelection.map(selection => {
  const section = techStack.find(item => item.category === selection.category);
  return {
    ...section,
    label: selection.label,
    toolLabels: selection.toolLabels,
    tools: selection.tools.map(tool => section.tools.find(item => item === tool)).filter(Boolean),
  };
});

const projects = [
  {
    category: "web",
    title: "NurseLy Study",
    role: "Creator / Full-Stack Developer",
    type: "Education Technology / Web Application",
    projectType: "Personal Project",
    location: "Philippines",
    period: "2026",
    desc: "A web application I personally developed to help college nursing students organize their studies and improve their learning experience. I originally developed it for my girlfriend, who is studying nursing, but made it accessible to other nursing students as well.",
    img: "/images/nursely-study.webp",
    imageAlt: "NurseLy Study homepage with the headline Understand the body. Think like a nurse.",
    details: {
      overview: "College nursing students need a way to revisit lessons and decide what to practise next. I started with one nursing student's study routine and designed the application for other students working through the same program.",
      workflow: "Students can explore labelled 3D anatomy models, step through medical animations, and turn their own modules into reviewers, flashcards, and exams. Virtual patients, care plans, and dosage calculations add clinical practice.",
      image: "/images/nursely-study-mobile.webp",
      alt: "The public NurseLy Study landing page on a phone",
    },
    tech: ["Next.js", "React", "TypeScript", "Supabase"],
    link: "https://nurselystudy.vercel.app",
    actionLabel: "Explore Live Project",
  },
  {
    category: "web",
    title: "NOLTA Court Booking Website",
    shortName: "NOLTA",
    type: "Full-Stack Web Application",
    role: "Full-Stack Developer",
    status: "Live",
    location: "Batasan, Quezon City, Philippines",
    period: "2026",
    desc: "NOLTA is a full-stack court booking and reservation platform designed to simplify sports facility scheduling, court availability, and online reservations through a responsive and user-friendly web application.",
    img: noltaImage,
    imageAlt: "NOLTA Court Booking Website homepage preview",
    imageFit: "contain",
    tech: ['React', 'NestJS', 'Prisma ORM', 'Supabase'],
    link: "https://nolta-web.onrender.com/",
    actionLabel: "Live Website",
  },
  {
    category: "web",
    title: "Vitality Tracker",
    desc: "A responsive health tracking interface I developed to help users monitor everyday activity and health data.",
    role: "Front-End Developer",
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    img: Vitality,
    link: "https://vitalitytracker.app",
    linkText: "Visit Site"
  },
  {
    category: "web",
    title: "AI Chat",
    desc: "An AI chat application I built with a responsive React interface and a separate Express backend for Gemini API requests.",
    role: "Full-Stack Developer",
    tech: ['React', 'Tailwind CSS', 'Express.js', 'Gemini API'],
    img: aiChat,
    link: "https://ai-chat-snowy-mu.vercel.app",
    linkText: "Visit Site"
  },
  {
    category: "uiux",
    title: "Fit Tracker",
    role: "UI/UX Designer",
    tech: ['Figma'],
    desc: "Modern Figma UI design focusing on clean user experience for fitness tracking.",
    img: figma1,
    link: "https://www.figma.com/proto/d97Fr5Pdx8UFmAHHVpwVXv/FINAL-PROJECT?node-id=52-105&starting-point-node-id=52%3A105&t=QsXVjRp6wbDnW84U-1",
    linkText: "View Design"
  },
  {
    category: "video",
    title: "Short-Form Video Edits Folder",
    shortName: "Short-Form Edits",
    type: "Video Collection",
    videoCategories: ['Short-Form Videos', 'Social Media Content'],
    desc: "A collection of short-form video edits I created for Facebook, Instagram, and TikTok, focusing on high audience retention and creative storytelling.",
    img: "/images/short-form-video-editing.webp",
    imageAlt: "Video editing workspace with a laptop editing timeline, camera, and headphones",
    imageFit: "contain",
    link: "https://f.io/XudH6olA",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "uiux",
    title: "Rise Fit",
    featuredLabel: "Freelance Project",
    tech: ['Figma'],
    desc: "Intuitive mobile interface designed in Figma for health enthusiasts.",
    img: figma2,
    link: "https://www.figma.com/proto/GfaYaASRaaXXHHvDMdbAqc/final-project?node-id=1-2",
    linkText: "View Design"
  },
  {
    category: "uiux",
    title: "Shape Your Body",
    tech: ['Figma'],
    desc: "A structured and visually appealing fitness application prototype.",
    img: figma3,
    link: "https://www.figma.com/proto/UbQv3hR8SUTIilNiI2o8XW/Final-Project?node-id=21-32",
    linkText: "View Design"
  },
  {
    category: "uiux",
    title: "Health Tracker",
    tech: ['Figma'],
    desc: "Comprehensive health monitoring dashboard UI crafted with minimalism.",
    img: figma4,
    link: "https://www.figma.com/proto/PkBZ1D9v60sZGZbBe9jpoA/HEALTH-TRACKER?node-id=60-48",
    linkText: "View Design"
  },
  {
    category: "web",
    title: "apex5000",
    featuredLabel: "School Project",
    desc: "A PHP school project I built to simulate vehicle purchasing, upgrade selection, financing calculations, and delivery manifest generation.",
    tech: ['PHP', 'CSS3'],
    img: apex5000,
    link: "https://apex5000.vercel.app",
    linkText: "Visit Site"
  },
  {
    category: "video",
    title: "She's Dating The Gangster (Trailer)",
    videoCategories: ['Film & Vlogs'],
    desc: "Creative storytelling and high-impact editing for a cinematic trailer.",
    img: videoThumbnails["She's Dating The Gangster (Trailer)"],
    link: "https://youtu.be/CrDVxN9pC1A?si=R42Hjhf-Se8hM5Xc",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "Intramurals and Scimath 2023",
    videoCategories: ['Social Media Content'],
    desc: "A short video edit highlighting the Intramurals and Scimath Activity.",
    img: "/images/intramurals-scimath-2023.webp",
    imageAlt: "Intramurals basketball scene on the left and SciMath 2023 design on the right",
    imageFit: "contain",
    link: "https://youtu.be/Z6AojJ9b_Ho?si=L_8GBJHMmzp-v4Y3",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "She's Dating The Gangster (Short Film)",
    videoCategories: ['Film & Vlogs'],
    desc: "A short-film recreation shared as part of my film editing portfolio.",
    img: videoThumbnails["She's Dating The Gangster (Short Film)"],
    link: "https://youtu.be/60wxaOO0sbg?si=AIzBobI2oPGjK-dw",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "Mini Vlog #1",
    videoCategories: ['Film & Vlogs'],
    desc: "A personal mini vlog, edited as part of my video portfolio.",
    img: videoThumbnails["Mini Vlog #1"],
    link: "https://youtu.be/PmK_wF6q-e4?si=JiPI7Fxna7r8OAw5",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "Motivational Short Video",
    shortName: "Motivational Short Video",
    type: "Short-Form Video",
    videoCategories: ['Short-Form Videos', 'Social Media Content'],
    desc: "Short-form vertical editing focused on high audience retention.",
    img: "/images/motivational-short-video.webp",
    imageAlt: "Motivational Short Video artwork showing a person overlooking mountains and a golden sky",
    imageFit: "contain",
    link: "https://www.tiktok.com/@thryvnova.daily/video/7619230287410531591?is_from_webapp=1&sender_device=pc&web_id=7593043247263843847",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "Hotel & Resort Promotions",
    type: "Short-Form Promotional Video Collection",
    videoCategories: ['Hotel & Resort Promotions'],
    desc: "A collection of short-form promotional videos featuring hotels, resorts, and travel destinations, focusing on engaging visual storytelling, attention-grabbing hooks, and destination highlights.",
    img: "/images/hotel-resort-promotions.webp",
    imageAlt: "AI-generated illustrative cover of a tropical luxury resort with a swimming pool and palm trees in warm sunset light",
    imageFit: "contain",
    link: "https://drive.google.com/drive/folders/11FVASI4GkwfMv_X0yGX_Y_7MU80mYRWn?usp=sharing",
    linkText: "View Collection",
    achievement: {
      metric: "7M+ VIEWS ON TIKTOK",
      context: "Highest-performing TikTok video during my time with New Beginnings Creator Network.",
    },
    links: [
      { label: "View Collection", url: "https://drive.google.com/drive/folders/11FVASI4GkwfMv_X0yGX_Y_7MU80mYRWn?usp=sharing" },
      { label: "Watch on TikTok", url: "https://www.tiktok.com/@oceanfront.stays/video/7641301716104678670" },
    ],
    isVideo: true
  },
  {
    category: "video",
    title: "AI-Assisted Video Editing",
    type: "AI-Enhanced Video Collection",
    videoCategories: ['AI-Assisted Video Editing'],
    desc: "A collection of video editing projects incorporating AI-assisted tools, creative visual enhancements, and modern editing techniques to produce engaging digital content.",
    img: "/images/ai-assisted-video-editing.webp",
    imageAlt: "AI-generated illustrative cover of a professional editing workspace with a cinematic preview, multitrack timeline, and subtle AI-inspired node controls",
    imageFit: "contain",
    link: "https://drive.google.com/drive/folders/1o67deJaL_0uCSCEWG6QFs38plfIkSrUR?usp=sharing",
    linkText: "View Collection",
    isVideo: true
  },
  {
    category: "video",
    title: "The Gregorio Del Pilar",
    videoCategories: ['Social Media Content'],
    desc: "A compelling promotional video piece featuring smooth, modern transitions.",
    img: videoThumbnails["The Gregorio Del Pilar"],
    link: "https://youtu.be/ObcIEb3hynQ?si=c6ynr6bSnlOTqamN",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "New Yorker In Tondo",
    videoCategories: ['Film & Vlogs'],
    desc: "Narrative-driven film editing applying professional pacing techniques.",
    img: videoThumbnails["New Yorker In Tondo"],
    link: "https://youtu.be/YmoOnQ50ItM?si=NTKSCkPSEhaoNgtk",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "Indian Royal Spice Restaurant",
    videoCategories: ['Social Media Content'],
    desc: "High-energy commercial edit designed to captivate and promote.",
    img: videoThumbnails["Indian Royal Spice Restaurant"],
    link: "https://youtu.be/9BkI-9_kDJw?si=59RznqLHBsBpB0Eh",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "Wealth Habits",
    videoCategories: ['Short-Form Videos', 'Social Media Content'],
    desc: "Informative and engaging motivational edit tailored for social platforms.",
    img: videoThumbnails["Wealth Habits"],
    link: "https://youtu.be/WAbr7hQvYUU?si=t3Z-6RbWFNilH9BD",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "UniShelf Infomercial.mov",
    shortName: "UniShelf Infomercial",
    type: "Google Drive · MOV",
    desc: "Infomercial video in MOV format. Opens in Google Drive.",
    img: "/images/unishelf-infomercial.webp",
    imageAlt: "Frame from UniShelf Infomercial showing a tablet and payment card",
    imageFit: "contain",
    videoPreview: true,
    link: "https://drive.google.com/file/d/1NFcjpOvzVdpB8VYIEXFssB9ju759q4Dz/view?usp=sharing",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "GED0031_DC21_GroupTechCulture_Finals.mp4",
    shortName: "GED0031 DC21",
    type: "Google Drive · MP4",
    desc: "MP4 video file. Opens in Google Drive.",
    img: "/images/ged0031-group-tech-culture.webp",
    imageAlt: "Frame from Group Tech Culture showing a presenter and a digital communication backdrop",
    imageFit: "contain",
    videoPreview: true,
    link: "https://drive.google.com/file/d/1nrU1ejdO03WkkebPqxI-G4iUvZ-awwmI/view?usp=sharing",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "The Robot Who Waited",
    type: "Animated Short",
    videoCategories: ['2D Animation', 'Short-Form Videos', 'Social Media Content'],
    desc: "A caption-led animated short following a robot’s long wait and an unexpected reunion, with a shift from rainy city scenes to warm light.",
    featuredDesc: "A caption-led animated short following a robot's long wait and an unexpected reunion.",
    img: "/images/the-robot-who-waited.webp",
    imageAlt: "Generated illustrative cover of the robot and a child in a teal coat reunited in a rain-soaked courtyard at sunrise",
    imageFit: "contain",
    videoPreview: true,
    link: "https://drive.google.com/file/d/1vS1MbVbn_YLQLx6FRGeSS-Oamgct8Kd-/view?usp=drive_link",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "eBay-to-Amazon Business Story",
    type: "Short-Form Business Interview",
    videoCategories: ['Short-Form Videos', 'Social Media Content'],
    desc: "A short-form business interview edit combining a speaker-led story with bold captions, calendar graphics, and animated delivery visuals.",
    img: "/images/ebay-to-amazon-business-story.webp",
    imageAlt: "Generated illustrative cover of the business story’s speaker at a podcast microphone beside parcel and delivery graphics",
    imageFit: "contain",
    videoPreview: true,
    link: "https://drive.google.com/file/d/1EXO6zAq2Tf6I6o43Fln-Rjp_EtMSP29L/view?usp=drive_link",
    linkText: "Watch Video",
    isVideo: true
  },
  {
    category: "video",
    title: "Mindrop Clips",
    type: "Short-Form Promotional Content",
    videoCategories: ['Short-Form Videos', 'Social Media Content'],
    desc: "Short-form promotional content for Mindrop Clips, a TikTok account focused on podcasts, mindset, and business.",
    featuredDesc: "Short-form promotional content focused on creative storytelling, engaging hooks, and social media-ready video production.",
    img: "/images/mindrop-clips.webp",
    imageAlt: "Mindrop Clips short-form brand promotional content thumbnail",
    imageFit: "contain",
    link: "https://www.tiktok.com/@mindrop.clips",
    linkText: "View TikTok",
    links: [
      { label: "Watch on TikTok", url: "https://www.tiktok.com/@mindrop.clips" },
      { label: "Watch on YouTube", url: "https://www.youtube.com/@mindropdaily/shorts" },
    ],
    isVideo: true
  },
  {
    category: "video",
    title: "HISTORY BEYOND",
    type: "Animated Documentary / Educational Content / YouTube Production",
    projectType: "Personal Creative Project",
    role: "Creator / Video Editor / Animation and Content Producer",
    videoCategories: ["Animated Documentary", "Short-Form Videos"],
    desc: "An animated educational YouTube channel exploring history across the world, ancient civilizations, historical events, humanity, and stories about the universe. The channel produces both long-form and short-form animated content using visual storytelling, animation, narration, and sound design.",
    featuredDesc: "An animated educational YouTube channel exploring world history, ancient civilizations, humanity, and stories about the universe, in long-form and short-form videos.",
    img: "/images/history-beyond-channel-banner.webp",
    imageAlt: "HISTORY BEYOND — Beyond What We Know. Channel banner with a classical statue, torn maps, and the Titanic.",
    coverHasTitle: true,
    details: {
      overview: "Long-form videos tell stories such as the burial of Pompeii, the sinking of the Titanic, and the Chernobyl disaster. Shorts focus on a single moment.",
      workflow: "I create the channel's content, from animation and visual storytelling to video editing, narration, and sound design.",
      image: "/images/history-beyond-shorts.webp",
      alt: "Channel thumbnail for the Short The Button That Was Meant to Stop Chernobyl",
      width: 405, height: 608,
    },
    links: [{ label: "Watch on YouTube", url: "https://www.youtube.com/@HistoryBeyond-youtube" }],
    isVideo: true,
  },
  {
    category: "video",
    title: "Nico: The Animated Series",
    type: "Animated Storytelling Series",
    videoCategories: ['2D Animation', 'Short-Form Videos', 'Social Media Content'],
    desc: "An animated storytelling series featuring Nico, an ordinary kid navigating extraordinary situations through creative visuals, character-driven stories, and engaging short-form animation.",
    img: "/images/nico-animated-series-thumbnail.webp",
    imageBackground: "dark",
    imageAlt: "Nico: The Animated Series official banner featuring animated characters.",
    imageFit: "contain",
    links: [
      { label: "Watch on YouTube", url: "https://www.youtube.com/@ItsNicoAnimated" },
      { label: "Watch on TikTok", url: "https://www.tiktok.com/@itsnico.animated" },
    ],
    isVideo: true
  },
  {
    category: "video",
    title: "Brand Promotional Video Edits",
    type: "Short-Form Promotional Collection",
    videoCategories: ['Brand Promotions', 'Short-Form Videos', 'Social Media Content'],
    desc: "A collection of short-form promotional edits spanning Linjer jewelry, fashion, lifestyle, and real estate, using product close-ups, on-screen captions, and social media-focused storytelling.",
    featuredDesc: "A collection of short-form promotional edits spanning jewelry, fashion, lifestyle, and real estate, using product close-ups, on-screen captions, and social media-focused storytelling.",
    img: "/images/brand-promotional-video-edits.webp",
    imageAlt: "Brand promotion editing studio with a camera, video editing timeline, and product showcase.",
    imageFit: "contain",
    link: "https://drive.google.com/drive/folders/1VhJAHyQsGUlE909L8yr9ot7Fj-bNKjRv?usp=sharing",
    linkText: "View Collection",
    isVideo: true
  }
];

const noltaProject = projects.find(project => project.title === 'NOLTA Court Booking Website');

const galleryImages = [
  { alt: "Gallery Image 1", src: me1 },
  { alt: "Gallery Image 2", src: me2 },
  { alt: "Gallery Image 3", src: me3 },
  { alt: "Gallery Image 4", src: me4 },
  { alt: "Gallery Image 5", src: me5 },
];

const experience = [
  {
    "title": "Full-Stack Developer",
    "company": "NOLTA Court Booking Website",
    "location": "Batasan, Quezon City, Philippines",
    "period": noltaProject.period,
    "current": true
  },
  {
    "title": "Short-Form Video Editor",
    "company": "New Beginnings Creator Network",
    "location": "Glendale, California, USA",
    "period": "2026"
  },
  {
    "title": "UI/UX Designer",
    "company": "School Project & Freelance",
    "period": "2025"
  },
  {
    "title": "Front-End Developer",
    "company": "Vitality Health Tracker",
    "location": "Auckland, New Zealand",
    "period": "2024 – 2025"
  },
  {
    "title": "Social Media Assistant & Video Editor",
    "company": "The Royal Indian Spice Restaurant",
    "location": "Quezon City, Philippines",
    "period": "2024"
  },
  {
    "title": "Video Editor",
    "company": "Freelance",
    "period": "2023"
  },
  {
    "title": "Lyrical Video Editor",
    "company": "Freelance",
    "period": "2021 – 2022"
  }
];

const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
        body {
            font-family: var(--f-body, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif);
            margin: 0;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            text-rendering: optimizeLegibility;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #3f3f46; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #71717a; }
        html.light ::-webkit-scrollbar-thumb { background: #d4d4d8; }
        html.light ::-webkit-scrollbar-thumb:hover { background: #a1a1aa; }
      `
    }}
  />
);

const CertificationContent = ({ cert, theme, onPreview, compact = false }) => {
  const Summary = cert.pdf ? 'a' : cert.image ? 'button' : 'div';
  const Title = compact ? 'h3' : 'h2';

  return (
    <>
      <Summary
        href={cert.pdf}
        target={cert.pdf ? '_blank' : undefined}
        rel={cert.pdf ? 'noopener noreferrer' : undefined}
        type={!cert.pdf && cert.image ? 'button' : undefined}
        onClick={!cert.pdf && cert.image ? event => onPreview(cert.image, cert.title, event.currentTarget) : undefined}
        aria-label={cert.image ? `View ${cert.title}` : undefined}
        className={`w-full text-left ${compact ? 'py-2 px-3' : 'flex h-full min-w-0 flex-col items-start p-5'} ${cert.image ? 'cursor-pointer' : ''}`}
      >
        {!compact && <img src={thumbnailFor(cert.image)} alt="" width="640" height="452" loading="lazy" decoding="async" className="mb-4 h-28 w-full rounded-sm bg-zinc-100 object-contain" />}
        <Title className={`${compact ? 'text-[0.75rem] tracking-tight mb-0.5' : 'text-sm mb-2 tracking-tight break-words'} font-semibold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
          {cert.title}
        </Title>
        <p className={`${compact ? 'text-[0.65rem]' : 'text-sm mt-auto'} font-medium ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
          {cert.issuer}
        </p>
      </Summary>
    </>
  );
};

function scrollToPortfolioSection(id, behavior = 'smooth') {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  const request = new CustomEvent('portfolio:story-anchor', { detail: { id, behavior }, cancelable: true });
  if (!window.dispatchEvent(request)) return;
  const header = document.querySelector('.pf-nav')?.getBoundingClientRect().height ?? 0;
  window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - header - 12, behavior });
}

export default function App() {
  const getInitialTheme = () => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  };

  const [theme, setTheme] = useState(getInitialTheme);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImg, setModalImg] = useState('');
  const [modalAlt, setModalAlt] = useState('Image preview');
  const modalTriggerRef = useRef(null);
  
  const viewFromHash = () => {
    const view = window.location.hash.replace('#view/', '');
    return ['projects', 'videos', 'tech', 'gear', 'certs', 'gallery', topVideosView].includes(view) ? view : 'home';
  };
  const [activeView, setActiveView] = useState(viewFromHash);
  useEffect(() => {
    const titles = {
      projects: 'All Projects', videos: 'Video Editing Portfolio', tech: 'Tech Stack & Tools',
      gear: 'My Gear & Setup', certs: 'Certifications', gallery: 'Gallery',
      [topVideosView]: 'Top Performing Videos',
    };
    document.title = titles[activeView]
      ? `${titles[activeView]} | Lucas Andrei Eguna`
      : 'Lucas Andrei Eguna | Full-Stack Developer & Video Editor';
  }, [activeView]);
  const [activeProjectFilter, setActiveProjectFilter] = useState('all');
  usePortfolioMotion(activeView, activeProjectFilter);

  useLayoutEffect(() => {
    try {
      localStorage.setItem('theme', theme);
    } catch { /* Theme switching still works when storage is unavailable. */ }
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
    } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  const previousView = useRef(activeView);
  useEffect(() => {
    // Keep native scroll restoration on reload; reset only when changing views.
    if (previousView.current !== activeView) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (activeView !== 'home') document.querySelector('main h1')?.focus({ preventScroll: true });
    }
    previousView.current = activeView;
    const main = document.querySelector('main');
    main?.classList.toggle('pf-subpage', activeView !== 'home');
  }, [activeView]);

  const openModal = (imgSrc, description = 'Image preview', trigger = document.activeElement) => {
    modalTriggerRef.current = trigger;
    setModalImg(imgSrc);
    setModalAlt(description);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  const pendingSection = useRef(null);
  const sectionFrame = useRef(0);
  const queueSection = useCallback((id, behavior) => {
    cancelAnimationFrame(sectionFrame.current);
    sectionFrame.current = requestAnimationFrame(() => scrollToPortfolioSection(id, behavior));
  }, []);
  useEffect(() => {
    const restore = () => {
      const view = viewFromHash();
      cancelAnimationFrame(sectionFrame.current);
      const id = window.location.hash.slice(1) || 'top';
      const homeIsMounted = Boolean(document.querySelector('main.pf-main'));
      pendingSection.current = view === 'home' && !homeIsMounted ? { id, behavior: 'instant' } : null;
      setActiveView(view);
      if (view === 'home' && homeIsMounted) queueSection(id, 'instant');
    };
    if (performance.getEntriesByType('navigation')[0]?.type !== 'reload') restore();
    window.addEventListener('popstate', restore);
    window.addEventListener('hashchange', restore);
    return () => {
      cancelAnimationFrame(sectionFrame.current);
      window.removeEventListener('popstate', restore);
      window.removeEventListener('hashchange', restore);
    };
  }, [queueSection]);
  useEffect(() => {
    if (activeView !== 'home' || !pendingSection.current) return;
    const { id, behavior } = pendingSection.current;
    pendingSection.current = null;
    queueSection(id, behavior);
  }, [activeView, queueSection]);

  const goSection = (id) => {
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`);
    if (activeView !== 'home') {
      pendingSection.current = { id, behavior: 'instant' };
      setActiveView('home');
      return;
    }
    queueSection(id, id !== 'top' && fullMotion() ? 'smooth' : 'instant');
  };
  const goHome = () => goSection('top');

  const navigateTo = (view) => {
    cancelAnimationFrame(sectionFrame.current);
    pendingSection.current = null;
    window.history.pushState(null, '', view === 'home' ? '#top' : `#view/${view}`);
    setActiveView(view);
  };

  const renderViewHeading = (title, back = 'home') => (
    <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">
      <button type="button" onClick={() => navigateTo(back)} className="inline-flex min-h-9 items-center gap-2 text-sm font-medium transition-opacity hover:opacity-75">
        <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5m7-7-7 7 7 7" /></svg>
        {back === 'videos' ? 'Back to Video Editing Portfolio' : 'Back to Home'}
      </button>
      <h1 tabIndex={-1} className="text-xl font-bold tracking-tight md:text-2xl">{title}</h1>
    </div>
  );

  const renderAllProjects = () => (
    <main id="main-content" tabIndex={-1} className="fade-up mx-auto w-full max-w-5xl px-5 py-8">
      {renderViewHeading('All Projects')}
      <div aria-label="Project categories" className={`mb-6 flex flex-wrap gap-x-6 gap-y-3 border-b ${theme === 'dark' ? 'border-zinc-800' : 'border-zinc-200'}`}>
        {['all', 'web', 'uiux', 'video'].map(filter => (
          <button key={filter} type="button" aria-pressed={activeProjectFilter === filter} onClick={() => setActiveProjectFilter(filter)} className={`relative min-h-10 pb-3 text-xs font-semibold uppercase tracking-wide transition-opacity hover:opacity-75 ${activeProjectFilter === filter ? 'border-b-2 border-current' : ''}`}>
            {{ all: 'ALL', web: 'WEBSITES', uiux: 'UI/UX', video: 'VIDEOS' }[filter]}
          </button>
        ))}
      </div>
      {activeProjectFilter === 'video' ? (
        <div className="space-y-8">
          {['Film & Vlogs', 'Short-form Edits'].map(group => (
            <section key={group} aria-label={group}>
              <h2 className="mb-4 text-base font-semibold tracking-tight">{group === 'Film & Vlogs' ? 'Film/Vlog' : group}</h2>
              <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2">
                {projects.filter(project => project.category === 'video' && (group === 'Film & Vlogs') === Boolean(project.videoCategories?.includes('Film & Vlogs'))).map(project => <ProjectCard key={project.title} project={project} theme={theme} />)}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter(project => activeProjectFilter === 'all' || project.category === activeProjectFilter).map(project => <ProjectCard key={project.title} project={project} theme={theme} headingLevel="h2" />)}
        </div>
      )}
    </main>
  );

  const renderAllVideos = () => (
    <main id="main-content" tabIndex={-1} className="fade-up mx-auto w-full max-w-5xl px-5 py-8">
      {renderViewHeading('Video Editing Portfolio')}
      <p className="mb-6 max-w-2xl text-sm leading-relaxed">Short-form edits, storytelling, and promotional content. Browse my existing work by category.</p>
      <VideoPortfolio projects={projects} theme={theme} />
    </main>
  );

  const renderAllTech = () => (
    <main id="main-content" tabIndex={-1} className="fade-up mx-auto w-full max-w-4xl px-5 py-8">
      {renderViewHeading('Tech Stack')}
      <div className="flex flex-col gap-8">
        {techStack.map(section => <TechCategory key={section.category} section={section} theme={theme} />)}
      </div>
    </main>
  );

  const renderGear = () => (
    <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-5xl px-5 py-8">
      {renderViewHeading('My Gear & Setup')}
      <p className="mb-8 max-w-2xl text-sm leading-relaxed opacity-80">The tools behind my development, editing, and everyday creative workflow.</p>
      <GearPage theme={theme} />
    </main>
  );

  const renderAllCerts = () => (
    <main id="main-content" tabIndex={-1} className="fade-up mx-auto w-full max-w-5xl px-5 py-8">
      {renderViewHeading('All Certifications')}
      <div className="grid auto-rows-fr grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className={`flex min-h-32 min-w-0 flex-col border rounded-lg transition-all ${
              theme === 'dark' ? 'border-zinc-800 bg-zinc-950 hover:bg-zinc-900' : 'border-zinc-200 bg-white hover:bg-zinc-50'
            }`}
          >
            <CertificationContent cert={cert} theme={theme} onPreview={openModal} />
          </div>
        ))}
      </div>
    </main>
  );

  const renderAllGallery = () => (
    <main id="main-content" tabIndex={-1} className="fade-up mx-auto w-full max-w-5xl px-5 py-8">
      {renderViewHeading('All Photos')}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryImages.map((image, idx) => (
          <button
            type="button"
            aria-label={`View ${image.alt}`}
            key={idx}
            className={`gallery-thumb flex aspect-square rounded-lg overflow-hidden hover:opacity-80 transition-opacity cursor-pointer border ${
              theme === 'dark' ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-white'
            }`}
            onClick={event => openModal(image.src, image.alt, event.currentTarget)}
          >
            <img src={thumbnailFor(image.src)} alt={image.alt} loading="lazy" decoding="async" width="320" height="320" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </main>
  );

  const homeData = {
    projects, techGroups: featuredTechStack, experience, certifications, gallery: galleryImages,
    profile: profileImg, profileAlt: profileSigma, resumeHref: resumeDoc,
    contact: { email: 'egunalucasandrei@gmail.com', phone: '+63 9465685471', phoneHref: 'tel:+639465685471' },
  };

  return (
    <div className="pf-app min-h-screen flex flex-col w-full font-sans">
      <GlobalStyles />
      <LightTrails />
      {import.meta.env.DEV && <MotionDebug />}
      <a href="#main-content" className="skip-link">Skip to content</a>

      <ImageModal open={isModalOpen} source={modalImg} alt={modalAlt} theme={theme} onClose={closeModal} triggerRef={modalTriggerRef} />

      <Nav theme={theme} onToggleTheme={toggleTheme} onSection={goSection} onHome={goHome} isHome={activeView === 'home'} resumeHref={resumeDoc} />

      {activeView === 'projects' && renderAllProjects()}
      {activeView === 'certs' && renderAllCerts()}
      {activeView === 'gallery' && renderAllGallery()}
      {activeView === 'tech' && renderAllTech()}
      {activeView === 'gear' && renderGear()}
      {activeView === 'videos' && renderAllVideos()}
      {activeView === topVideosView && <main id="main-content" tabIndex={-1} className="fade-up mx-auto w-full max-w-5xl px-5 py-8">
        {renderViewHeading('Top Performing Videos', 'videos')}
        <TopPerformingVideos theme={theme} />
      </main>}

      {activeView === 'home' && (
        <Home
          theme={theme}
          data={homeData}
          actions={{ section: goSection, view: navigateTo, preview: openModal }}
        />
      )}

      <footer className="pf-footer">
        <div className="pf-container">
          <span>© 2026 Lucas Andrei Eguna</span>
          <span className="pf-mono">Designed &amp; built by me · React + Vite</span>
        </div>
      </footer>
    </div>
  );
}
