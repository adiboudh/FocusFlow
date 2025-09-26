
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
      url: `${siteUrl}/leaderboard`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    }
  ];

  // Dynamic blog post routes with staggered dates and updated priority
  const baseDateForBlogs = new Date();
  const blogPostRoutes = blogPosts.map((post, index) => {
    // Stagger modification time by 15 minutes for each post
    const lastModifiedDate = new Date(baseDateForBlogs.getTime() - index * 15 * 60 * 1000);
    return {
      url: `${siteUrl}/blogs/${post.slug}`,
      lastModified: lastModifiedDate,
      changeFrequency: 'monthly',
      priority: 0.85, // Updated priority
    };
  });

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
      },
      {
        url: `${siteUrl}/games/pattern-path`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      }
  ];
  
  // Dynamic study material routes
  const baseDateForStudy = new Date();
  const studyMaterialRoutes = studyMaterials.map((material, index) => {
    // Stagger modification time by 10 minutes for each material
    const lastModifiedDate = new Date(baseDateForStudy.getTime() - index * 10 * 60 * 1000);
    return {
        url: `${siteUrl}/study-material/${material.slug}`,
        lastModified: lastModifiedDate,
        changeFrequency: 'monthly',
        priority: 0.8,
    }
  });

  return [
    ...staticRoutes,
    ...blogPostRoutes,
    ...gameRoutes,
    ...studyMaterialRoutes,
  ];
}
