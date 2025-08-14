
import { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blogData';
import { studyMaterials } from '@/lib/studyMaterialsData'; // Import study materials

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
      priority: 0.9,
    },
     {
      url: `${siteUrl}/study-material`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/games`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/visualizations`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/leaderboard`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    }
  ];

  // Dynamic blog post routes
  const blogPostRoutes = blogPosts.map((post) => ({
    url: `${siteUrl}/blogs/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Dynamic game routes
  const gameRoutes = [
      {
        url: `${siteUrl}/games/speed-math`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      },
      {
        url: `${siteUrl}/games/circle-memory`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      }
  ];
  
  // Dynamic study material routes
  const studyMaterialRoutes = studyMaterials.map((material) => ({
    url: `${siteUrl}/study-material/${material.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Dynamic visualization routes
  const visualizationRoutes = [
      {
        url: `${siteUrl}/visualizations/zen-garden`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
       {
        url: `${siteUrl}/visualizations/solar-system`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
       {
        url: `${siteUrl}/visualizations/data-stream`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
  ];


  return [
    ...staticRoutes,
    ...blogPostRoutes,
    ...gameRoutes,
    ...studyMaterialRoutes,
    ...visualizationRoutes,
  ];
}
