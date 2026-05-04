import { getAllArticles, getAllCaseStudies } from '@/lib/articles';

export default function sitemap() {
  const base = 'https://ironline.systems';

  const staticPages = [
    { url: base, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${base}/insights`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/case-studies`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/portfolio`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const articles = getAllArticles().map((a) => ({
    url: `${base}/insights/${a.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const caseStudies = getAllCaseStudies().map((cs) => ({
    url: `${base}/case-studies/${cs.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...articles, ...caseStudies];
}
