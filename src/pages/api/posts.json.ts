import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { marked } from 'marked';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );

  const postsData = posts.map(post => {
    const slug = post.id;
    // Assolutizza i media relativi (/fb/...) nell'HTML convertito
    const html = marked.parse(post.body ?? '', { async: false }) as string;

    return {
      slug,
      title: post.data.title,
      excerpt: post.data.description ?? null,
      content: post.body ?? '',
      contentHtml: html.replace(/(src|href)="\/(?!\/)/g, '$1="https://db3k-blog.pages.dev/'),
      pubDate: post.data.pubDate.toISOString(),
      updatedDate: post.data.updatedDate?.toISOString() ?? null,
      tags: post.data.tags ?? [],
      coverImage: post.data.image ?? null,
      coverAlt: null,
      author: 'DB3K Team',
      url: `https://db3k-blog.pages.dev/posts/${slug}/`,
    };
  });

  return new Response(JSON.stringify({
    posts: postsData,
    total: postsData.length,
    page: 1,
    perPage: postsData.length,
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
};