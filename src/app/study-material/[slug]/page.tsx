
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "When is the main application deadline for universities in Europe?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Application deadlines vary significantly by country and even by university. For the main autumn intake, deadlines for international students are often in January (e.g., Sweden, Netherlands for Numerus Fixus programs) or March (e.g., Denmark). However, some countries like Germany have later deadlines around July. Always check the specific university's website for the exact date."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to speak the local language to study in a European country?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not necessarily for your studies, but it is highly recommended for daily life. Most of the countries listed offer a wide range of Master's programs taught entirely in English. For Bachelor's programs, English-taught options are available but less common than in the local language. You will typically need to provide an English proficiency test score like IELTS or TOEFL."
        }
      },
      {
        "@type": "Question",
        "name": "Is tuition free in Germany and Norway for international students?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Public universities in Germany are tuition-free for both EU and non-EU students for most Bachelor's and consecutive Master's programs (except in the state of Baden-Württemberg). In Norway, tuition fees were introduced for non-EU/EEA students starting in Autumn 2023. While the quality of education is high, you must now budget for significant tuition fees in Norway."
        }
      },
      {
        "@type": "Question",
        "name": "What is a 'blocked account' and which countries require it?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A blocked account (Sperrkonto) is a special bank account required for a student visa in some countries to prove you have sufficient funds to cover your living expenses. Germany is the most well-known country that requires this, with the amount set annually (around €11,904 for 2025). Belgium also uses a similar system."
        }
      }
    ]
  };

  return (
    <>
      <Script
        id={`study-material-article-schema-${material.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id={`study-material-faq-schema-${material.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
