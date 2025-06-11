
import type { Metadata, ResolvingMetadata } from 'next';
import { blogPosts, type BlogPost } from '@/lib/blogData';
import BlogPostClient from './BlogPostClient';
import { notFound } from 'next/navigation';
import Script from 'next/script';

type Props = {
  params: { id: string };
};

const siteUrl = 'https://achievewithfocus.com';

function getPost(id: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === id || post.id.toString() === id);
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const post = getPost(params.id);

  if (!post) {
    return {
      title: 'Blog Post Not Found', // Template will add "| FocusFlow - AchieveWithFocus.com"
      description: 'The blog post you are looking for could not be found.',
    };
  }

  const previousKeywords = (await parent).keywords || [];
  const newKeywords = Array.isArray(previousKeywords) ? 
    [...new Set([...post.keywords, ...previousKeywords])] : // Ensure unique keywords
    [...new Set([...post.keywords])];


  return {
    title: `${post.title}`, // Template will add "| FocusFlow - AchieveWithFocus.com"
    description: post.description,
    keywords: newKeywords,
    openGraph: {
        title: `${post.title} | FocusFlow Blog`,
        description: post.description,
        type: 'article',
        url: `${siteUrl}/blogs/${post.slug}`, 
        // images: [post.imageUrl || `${siteUrl}/default-og-image.png`], // Add a default OG image or post specific
        // publishedTime: post.date, // If you add date to blogData
        // authors: ['FocusFlow Team'], // Or specific author
    },
    twitter: {
        card: 'summary_large_image',
        title: `${post.title} | FocusFlow Blog`,
        description: post.description,
        // images: [post.imageUrl || `${siteUrl}/default-twitter-image.png`],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.id);

  if (!post) {
    notFound(); 
  }

  // Basic Article Schema - Can be expanded
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.description,
    // "image": post.imageUrl || `${siteUrl}/default-article-image.png`, // If you have images for posts
    // "datePublished": post.date, // If you add date to blogData
    // "author": {
    //   "@type": "Organization", // Or "Person"
    //   "name": "FocusFlow Team"
    // },
    "publisher": {
      "@type": "Organization",
      "name": "FocusFlow",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/focusflow-logo.png` // Replace with your actual logo URL
      }
    },
    "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${siteUrl}/blogs/${post.slug}`
    }
  };


  return (
    <>
      <Script
        id={`article-schema-${post.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BlogPostClient post={post} />
    </>
  );
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.slug,
  }));
}
