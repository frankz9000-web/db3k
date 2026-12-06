import { getCollection } from 'astro:content';

const site = 'https://db3k-blog.pages.dev';

export const GET = async () => {
  const posts = await getCollection('posts');
  const pillole = await getCollection('pillole');
  const atleti = await getCollection('atleti');

  const postsArr = Array.isArray(posts) ? posts : [...posts];
  const pilloleArr = Array.isArray(pillole) ? pillole : [...pillole];
  const atletiArr = Array.isArray(atleti) ? atleti : [...atleti];

  const allTags = [
    ...new Set(postsArr.map((entry) => entry.data.tags ?? []).flat()),
  ].sort();

  // Sezioni principali del sito (tutte linkate dal menu e dal footer):
  // vanno in sitemap, altrimenti Google non le indicizza.
  const sections = [
    '/',
    '/pillole/',
    '/atleti/',
    '/albums/',
    '/reels/',
    '/sponsor/',
    '/download/',
    '/tags/',
    '/chi-siamo/',
    '/contatti/',
    '/privacy/',
    '/cookie-policy/',
    ...allTags.map((tag) => `/tags/${encodeURIComponent(tag)}/`),
  ];

  const postsSorted = postsArr.sort(
    (a, b) => new Date(b.data.pubDate).valueOf() - new Date(a.data.pubDate).valueOf()
  );
  const pilloleSorted = pilloleArr.sort(
    (a, b) => new Date(b.data.pubDate).valueOf() - new Date(a.data.pubDate).valueOf()
  );
  const atletiSorted = atletiArr.sort(
    (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999)
  );

  const byDate = (d: Date) => new Date(d).toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.w3.org/2000/Sitemap">`;

  for (const page of sections) {
    xml += `\n  <url><loc>${site}${page}</loc></url>`;
  }

  for (const post of postsSorted) {
    const lastmod = post.data.updatedDate ?? post.data.pubDate;
    xml += `\n  <url><loc>${site}/posts/${post.id}/</loc><lastmod>${byDate(lastmod)}</lastmod></url>`;
  }

  for (const pilloa of pilloleSorted) {
    xml += `\n  <url><loc>${site}/pillole/${pilloa.id}/</loc><lastmod>${byDate(pilloa.data.pubDate)}</lastmod></url>`;
  }

  for (const atleta of atletiSorted) {
    xml += `\n  <url><loc>${site}/atleti/${atleta.id}/</loc></url>`;
  }

  xml += `\n</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
};