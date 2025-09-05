import type { Metadata } from 'next';
import Script from 'next/script';
import * as XLSX from 'xlsx';
import IITPatnaPlacementClient from '@/components/placement/IITPatnaPlacementClient';

export const revalidate = 3600; // revalidate every hour
const siteUrl = 'https://achievewithfocus.com';

export interface PlacementData {
  Company: string;
  CTC: number;
  Offers: number;
  PPO: string;
  Remarks: string;
  Branch?: string[];
}

export interface PlacementStats {
  totalOffers: number;
  averageCTC: number;
  highestCTC: number;
  lowestCTC: number;
  companiesCount: number;
  ppoCount: number;
}

export interface ChartData {
  name: string;
  offers: number;
}
export interface BranchData {
  name: string;
  offers: number;
  highestCTC: number;
  averageCTC: number;
}

async function getPlacementData(): Promise<{
  data: PlacementData[];
  stats: PlacementStats;
  chartData: ChartData[];
  branchData: BranchData[];
  lastModified: string;
}> {
  try {
    const fileUrl = 'https://raw.githubusercontent.com/officialadityaaa/resources/main/placements_corrected_2026.xlsx';
    const commitsApi =
      'https://api.github.com/repos/officialadityaaa/resources/commits?path=placements_corrected_2026.xlsx&page=1&per_page=1';

    // Attempt to get last modified
    let lastModified = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    try {
      const commitResp = await fetch(commitsApi, {
        headers: { 'User-Agent': 'IITP-placements-tracker' },
        next: { revalidate: 900 },
      });
      if (commitResp.ok) {
        const json = await commitResp.json();
        const iso = json?.[0]?.commit?.author?.date;
        if (iso) {
          lastModified = new Date(iso).toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            dateStyle: 'medium',
            timeStyle: 'short',
          });
        }
      }
    } catch {
      // best-effort; keep default
    }

    // Fetch Excel
    const excelResp = await fetch(fileUrl, { next: { revalidate: 900 } });
    if (!excelResp.ok) throw new Error(`Failed to fetch Excel: ${excelResp.status}`);
    const arrayBuffer = await excelResp.arrayBuffer();

    const workbook = XLSX.read(arrayBuffer);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

    const sanitizedData: PlacementData[] = jsonData.map((row) => ({
      Company: String(row.Company ?? 'N/A').trim(),
      CTC: Number(row['CTC (LPA)']) || 0,
      Offers: Number(row.Offers) || 0,
      PPO: String(row.PPO ?? 'No'),
      Remarks: String(row.Remarks ?? ''),
      Branch: row.Branch ? String(row.Branch).split(',').map((b: string) => b.trim()) : [],
    }));

    // Remove summary rows
    const excludedCompanies = new Set([
      'Highest CTC',
      'Lowest CTC',
      'Expected CTC (Weighted by Offers)',
      'Average CTC (Simple)',
      'Total Offers',
    ]);
    const filteredData = sanitizedData.filter((r) => !excludedCompanies.has(r.Company));

    // Aggregations
    let totalOffers = 0;
    let totalCTCProduct = 0;
    let highestCTC = 0;
    let lowestCTC = Infinity;
    const companySet = new Set<string>();
    let ppoCount = 0;

    const branchStats: Record<
      string,
      { totalOffers: number; totalCTCProduct: number; highestCTC: number }
    > = {};

    for (const row of filteredData) {
      companySet.add(row.Company);
      const offers = row.Offers || 0;
      const ctc = row.CTC || 0;

      if (row.PPO?.toLowerCase() === 'yes') ppoCount += offers;

      if (offers > 0 && ctc > 0) {
        totalOffers += offers;
        totalCTCProduct += ctc * offers;
        if (ctc > highestCTC) highestCTC = ctc;
        if (ctc < lowestCTC) lowestCTC = ctc;

        for (const branch of row.Branch || []) {
          if (!branchStats[branch]) {
            branchStats[branch] = { totalOffers: 0, totalCTCProduct: 0, highestCTC: 0 };
          }
          branchStats[branch].totalOffers += offers; // approximation if multi-branch
          branchStats[branch].totalCTCProduct += ctc * offers;
          if (ctc > branchStats[branch].highestCTC) branchStats[branch].highestCTC = ctc;
        }
      }
    }

    const averageCTC = totalOffers > 0 ? totalCTCProduct / totalOffers : 0;
    if (lowestCTC === Infinity) lowestCTC = 0;

    const stats: PlacementStats = {
      totalOffers,
      averageCTC,
      highestCTC,
      lowestCTC,
      companiesCount: companySet.size,
      ppoCount,
    };

    const chartData: ChartData[] = [
      { name: '> 40 LPA', offers: filteredData.filter((d) => d.CTC > 40).reduce((acc, d) => acc + d.Offers, 0) },
      { name: '30–40 LPA', offers: filteredData.filter((d) => d.CTC >= 30 && d.CTC <= 40).reduce((acc, d) => acc + d.Offers, 0) },
      { name: '20–30 LPA', offers: filteredData.filter((d) => d.CTC >= 20 && d.CTC < 30).reduce((acc, d) => acc + d.Offers, 0) },
      { name: '10–20 LPA', offers: filteredData.filter((d) => d.CTC >= 10 && d.CTC < 20).reduce((acc, d) => acc + d.Offers, 0) },
      { name: '< 10 LPA', offers: filteredData.filter((d) => d.CTC > 0 && d.CTC < 10).reduce((acc, d) => acc + d.Offers, 0) },
    ].filter((d) => d.offers > 0);

    const branchData: BranchData[] = Object.entries(branchStats)
      .map(([name, s]) => ({
        name,
        offers: s.totalOffers,
        highestCTC: s.highestCTC,
        averageCTC: s.totalOffers > 0 ? s.totalCTCProduct / s.totalOffers : 0,
      }))
      .sort((a, b) => b.highestCTC - a.highestCTC);

    return { data: filteredData, stats, chartData, branchData, lastModified };
  } catch (e) {
    console.error('Error loading placement data:', e);
    return {
      data: [],
      stats: { totalOffers: 0, averageCTC: 0, highestCTC: 0, lowestCTC: 0, companiesCount: 0, ppoCount: 0 },
      chartData: [],
      branchData: [],
      lastModified: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const { stats, lastModified } = await getPlacementData();
  const title = `IIT Patna Placements 2026 (Live) — Highest CTC ₹${stats.highestCTC} LPA`;
  const description = `Live, automatically updated IIT Patna Placements 2026 dashboard. Track company-wise offers, highest and average CTC, and branch-wise stats. Last updated ${lastModified}.`;

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: `${siteUrl}/iit-patna-placement-2026` },
    keywords: [
      'IIT Patna Placements 2026',
      'IIT Patna',
      'B.Tech placements',
      'IIT Patna CSE placements',
      'IIT Patna ECE placements',
      'highest package IIT Patna',
      'average package IIT Patna',
      'placement statistics 2026',
      'IIT Patna placement report',
      'IIT Patna Placements 2025',
    ],
    openGraph: {
      type: 'website',
      url: `${siteUrl}/iit-patna-placement-2026`,
      siteName: 'FocusFlow',
      title,
      description,
      images: [`${siteUrl}/iit-patna-placement-2026/opengraph-image`],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}/iit-patna-placement-2026/opengraph-image`],
      creator: '@yourhandle',
    },
    robots: { index: true, follow: true },
    authors: [{ name: 'Aditya Boudh' }],
  };
}

export default async function IITPatnaPlacementPage() {
  const { data, stats, chartData, branchData, lastModified } = await getPlacementData();

  // JSON-LD
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the highest package for IIT Patna Placements 2026?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `As of ${lastModified}, the highest package offered to the B.Tech 2026 batch at IIT Patna is ₹${stats.highestCTC} LPA.`,
        },
      },
      {
        '@type': 'Question',
        name: 'What is the average package for IIT Patna Placements 2026?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `The current average package is ₹${stats.averageCTC.toFixed(2)} LPA, based on ${stats.totalOffers} offers.`,
        },
      },
      {
        '@type': 'Question',
        name: 'How are CSE placements for the 2026 batch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The branch-wise table shows offers, highest, and average CTC as data becomes available.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is this data official?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Data is compiled from public sources and updated automatically. For official figures, refer to the IIT Patna T&P cell.',
        },
      },
    ],
  };

  const datasetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'IIT Patna B.Tech Placements 2026 (Live Data)',
    description:
      `Live dataset of company-wise placement offers for IIT Patna B.Tech 2026: company, CTC (LPA), offers, and PPO status. Last updated ${lastModified}.`,
    url: `${siteUrl}/iit-patna-placement-2026`,
    keywords: ['IIT Patna', 'Placements', 'Engineering', 'B.Tech', '2026 Batch', 'Salary Data', 'Recruitment'],
    creator: { '@type': 'Person', name: 'Aditya Boudh' },
    license: 'https://creativecommons.org/publicdomain/zero/1.0/',
    dateModified: new Date(lastModified).toISOString(),
  };

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Placements', item: `${siteUrl}/placements` },
      { '@type': 'ListItem', position: 3, name: 'IIT Patna 2026', item: `${siteUrl}/iit-patna-placement-2026` },
    ],
  };

  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'IIT Patna Placements 2026 — Live Tracker',
    url: `${siteUrl}/iit-patna-placement-2026`,
    dateModified: new Date(lastModified).toISOString(),
    isPartOf: { '@type': 'WebSite', name: 'FocusFlow', url: siteUrl },
  };

  return (
    <>
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Script id="dataset-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }} />
      <Script id="breadcrumbs" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Script id="webpage" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webpage) }} />
      <IITPatnaPlacementClient placementData={data} stats={stats} chartData={chartData} branchData={branchData} lastModified={lastModified} />
    </>
  );
}
