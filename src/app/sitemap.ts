import { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blogData';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = 'https://achievewithfocus.com';

  // Static routes
  const staticRoutes = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${siteUrl}/features`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/study-material`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/games`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    }
  ];

  // Dynamic blog post routes
  const blogPostRoutes = blogPosts.map((post) => ({
    url: `${siteUrl}/blogs/${post.slug}`,
    lastModified: new Date(), // Ideally this would come from post data if available
    changeFrequency: 'never',
    priority: 0.6,
  }));

  // Dynamic game routes
  const gameRoutes = [
      {
        url: `${siteUrl}/games/speed-math`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
      },
      {
        url: `${siteUrl}/games/circle-memory`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
      }
  ];

  return [
    ...staticRoutes,
    ...blogPostRoutes,
    ...gameRoutes,
  ];
}
