
import type { Metadata, ResolvingMetadata } from 'next';
import { blogPosts, type BlogPost } from '@/lib/blogData';
import BlogPostClient from './BlogPostClient';
import { notFound } from 'next/navigation';

type Props = {
  params: { id: string };
};

// Function to find a blog post by slug (or ID if you prefer)
function getPost(id: string): BlogPost | undefined {
  // Assuming 'id' from params is the slug
  return blogPosts.find(post => post.slug === id || post.id.toString() === id);
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const post = getPost(params.id);

  if (!post) {
    return {
      title: 'Blog Post Not Found | FocusFlow',
      description: 'The blog post you are looking for could not be found.',
    };
  }

  const previousKeywords = (await parent).keywords || [];
  const newKeywords = Array.isArray(previousKeywords) ? [...previousKeywords, ...post.keywords] : [...post.keywords];


  return {
    title: `${post.title} | FocusFlow Blog`,
    description: post.description,
    keywords: newKeywords,
    openGraph: {
        title: `${post.title} | FocusFlow Blog`,
        description: post.description,
        type: 'article',
        // images: [post.imageUrl || '/default-og-image.png'], // Add a default OG image
        url: `https://achievewithfocus.com/blogs/${post.slug}`, // Replace with your actual domain
    },
    twitter: {
        card: 'summary_large_image',
        title: `${post.title} | FocusFlow Blog`,
        description: post.description,
        // images: [post.imageUrl || '/default-og-image.png'],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.id);

  if (!post) {
    notFound(); // Triggers the not-found page if post doesn't exist
  }

  return <BlogPostClient post={post} />;
}

// Optional: generateStaticParams for SSG if you know all slugs at build time
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.slug,
  }));
}
