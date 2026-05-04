import fs from 'fs';
import path from 'path';

const articlesDir = path.join(process.cwd(), 'content', 'articles');
const caseStudiesDir = path.join(process.cwd(), 'content', 'case-studies');

export function getAllArticles() {
  const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.json'));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(articlesDir, file), 'utf-8');
    return JSON.parse(raw);
  });
}

export function getArticleBySlug(slug) {
  const filePath = path.join(articlesDir, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

export function getAllCaseStudies() {
  const files = fs.readdirSync(caseStudiesDir).filter((f) => f.endsWith('.json'));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(caseStudiesDir, file), 'utf-8');
    return JSON.parse(raw);
  });
}

export function getCaseStudyBySlug(slug) {
  const filePath = path.join(caseStudiesDir, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

export function getPortfolioData() {
  return [
    {
      title: 'Aurelia Golf Club',
      slug: 'aurelia-golf-club',
      category: 'Golf Club / Luxury Demo',
      image: '/demo-site-images/aurelia-golf-club.jpg',
      liveUrl: '/demos/demo-sites/aurelia_golf_flythrough.html',
      summary: 'A cinematic forward-travel golf course flythrough concept designed to showcase a premium club experience.',
      services: ['Web Design', 'Interactive Experience', 'Luxury Positioning', 'Course Showcase'],
      featured: true,
    },
    {
      title: 'Nexus Showpiece',
      slug: 'nexus-showpiece',
      category: 'Futuristic Site Demo',
      image: '/demo-site-images/nexus-showpiece.jpg',
      liveUrl: '/demos/demo-sites/nexus_showpiece.html',
      summary: 'A luxury service brand mockup focused on premium positioning, treatment discovery, and streamlined consultation booking.',
      services: ['Brand Refresh', 'UX Design', 'Conversion Layouts', 'Interactive Elements'],
      featured: true,
    },
    {
      title: 'Summit Roofing Group',
      slug: 'summit-roofing-group',
      category: 'Home Services',
      image: '/assets/portfolio/summit-roofing-group.jpg',
      liveUrl: '/demos/demo-sites/summit-roofing-group.html',
      summary: 'A contractor-focused website demo that highlights financing, storm response, and neighborhood proof in a clean sales flow.',
      services: ['Local SEO Layout', 'Trust Builders', 'Service Pages', 'CTA Strategy'],
      featured: false,
    },
    {
      title: 'Harbor Legal Advisory',
      slug: 'harbor-legal-advisory',
      category: 'Professional Services',
      image: '/assets/portfolio/harbor-legal-advisory.jpg',
      liveUrl: null,
      summary: 'A high-trust legal services concept designed around authority, clarity, and a more confident intake experience.',
      services: ['Messaging System', 'Authority Design', 'Mobile UX', 'Lead Intake'],
      featured: true,
    },
    {
      title: 'Forge Fitness Labs',
      slug: 'forge-fitness-labs',
      category: 'Fitness & Wellness',
      image: '/assets/portfolio/forge-fitness-labs.jpg',
      liveUrl: null,
      summary: 'A bold gym brand concept combining membership offers, coaching packages, and a sharper class discovery experience.',
      services: ['Landing Pages', 'Offer Structuring', 'Brand Presentation', 'Content Blocks'],
      featured: false,
    },
    {
      title: 'Cinder & Oak Interiors',
      slug: 'cinder-oak-interiors',
      category: 'Interior Design',
      image: '/assets/portfolio/cinder-oak-interiors.jpg',
      liveUrl: null,
      summary: 'An editorial-style design studio website that balances portfolio storytelling, process education, and inquiry conversion.',
      services: ['Portfolio UX', 'Editorial Layout', 'Visual Direction', 'Inquiry Flow'],
      featured: false,
    },
  ];
}
