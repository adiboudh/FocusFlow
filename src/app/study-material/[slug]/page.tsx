
import type { Metadata, ResolvingMetadata } from 'next';
import { studyMaterials } from '@/lib/studyMaterialsData';
import StudyMaterialDetailClient from './StudyMaterialDetailClient';
import { notFound } from 'next/navigation';
import Script from 'next/script';

type Props = {
  params: { slug: string };
};

const siteUrl = 'https://achievewithfocus.com';

function getStudyMaterial(slug: string) {
  return studyMaterials.find(material => material.slug === slug);
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const material = getStudyMaterial(params.slug);

  if (!material) {
    return {
      title: 'Study Material Not Found',
      description: 'The resource you are looking for could not be found.',
    };
  }

  const previousKeywords = (await parent).keywords || [];
  const newKeywords = Array.isArray(previousKeywords) ? 
    [...new Set([...material.keywords, ...previousKeywords])] :
    [...new Set([...material.keywords])];

  const canonicalUrl = `${siteUrl}/study-material/${material.slug}`;

  return {
    title: `${material.title} - Study Guide & Syllabus`,
    description: material.description,
    keywords: newKeywords,
    openGraph: {
        title: `${material.title} - Study Guide | FocusFlow`,
        description: material.description,
        type: 'article',
        url: canonicalUrl, 
    },
    twitter: {
        card: 'summary_large_image',
        title: `${material.title} - Study Guide | FocusFlow`,
        description: material.description,
    },
    alternates: {
        canonical: canonicalUrl,
    },
  };
}

export default function StudyMaterialDetailPage({ params }: Props) {
  const material = getStudyMaterial(params.slug);

  if (!material) {
    notFound(); 
  }
  
  const canonicalUrl = `${siteUrl}/study-material/${material.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": material.title,
    "description": material.description,
    "publisher": {
      "@type": "Organization",
      "name": "FocusFlow",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/focusflow-logo.png`
      }
    },
    "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonicalUrl
    }
  };

  return (
    <>
      <Script
        id={`study-material-article-schema-${material.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <StudyMaterialDetailClient material={material} />
    </>
  );
}

export async function generateStaticParams() {
  return studyMaterials.map((material) => ({
    slug: material.slug,
  }));
}
