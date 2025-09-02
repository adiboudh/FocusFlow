
import type { Metadata } from 'next';
import axios from 'axios';
import * as XLSX from 'xlsx';
import IITPatnaPlacementClient from './IITPatnaPlacementClient';
import Script from 'next/script';

const siteUrl = 'https://achievewithfocus.com';

export const revalidate = 3600; // Revalidate every hour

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

async function getPlacementData(): Promise<{ data: PlacementData[], stats: PlacementStats, chartData: ChartData[], branchData: BranchData[], lastModified: string }> {
  try {
    const fileUrl = 'https://raw.githubusercontent.com/officialadityaaa/resources/main/placements_corrected_2026.xlsx';
    
    // Get last modified date from GitHub API
    const repoApiUrl = 'https://api.github.com/repos/officialadityaaa/resources/commits?path=placements_corrected_2026.xlsx&page=1&per_page=1';
    let lastModified = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
    try {
        const commitResponse = await axios.get(repoApiUrl);
        if (commitResponse.data[0]?.commit?.author?.date) {
            lastModified = new Date(commitResponse.data[0].commit.author.date).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
        }
    } catch (apiError) {
        console.warn("Could not fetch last modified date from GitHub API, using current time.", apiError);
    }

    // Fetch the Excel file
    const response = await axios.get(fileUrl, { responseType: 'arraybuffer' });
    const workbook = XLSX.read(response.data);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

    const sanitizedData: PlacementData[] = jsonData.map(row => ({
        Company: String(row.Company || 'N/A').trim(),
        CTC: Number(row['CTC (LPA)']) || 0,
        Offers: Number(row.Offers) || 0,
        PPO: String(row.PPO || 'No'),
        Remarks: String(row.Remarks || ''),
        Branch: row.Branch ? String(row.Branch).split(',').map(b => b.trim()) : [],
    }));
    
    // Filter out summary rows from the main data list
    const excludedCompanies = [
      'Highest CTC',
      'Lowest CTC',
      'Expected CTC (Weighted by Offers)',
      'Average CTC (Simple)',
      'Total Offers'
    ];
    const filteredData = sanitizedData.filter(row => !excludedCompanies.includes(row.Company));


    let totalOffers = 0;
    let totalCTCProduct = 0;
    let highestCTC = 0;
    let lowestCTC = Infinity;
    let companiesCount = new Set(filteredData.map(d => d.Company)).size;
    let ppoCount = filteredData.reduce((acc, row) => acc + (row.PPO.toLowerCase() === 'yes' ? row.Offers : 0), 0);

    const branchStats: { [key: string]: { totalOffers: number, totalCTCProduct: number, highestCTC: number } } = {};

    filteredData.forEach(row => {
      const offers = row.Offers;
      const ctc = row.CTC;
      
      if (offers > 0) {
        totalOffers += offers;
        if (ctc > 0) {
          totalCTCProduct += ctc * offers;
          if (ctc > highestCTC) highestCTC = ctc;
          if (ctc < lowestCTC) lowestCTC = ctc;
        }

        if(row.Branch){
            row.Branch.forEach(branch => {
                if(!branchStats[branch]) {
                    branchStats[branch] = { totalOffers: 0, totalCTCProduct: 0, highestCTC: 0 };
                }
                branchStats[branch].totalOffers += offers; // This is an approximation if one offer spans multiple branches
                branchStats[branch].totalCTCProduct += ctc * offers;
                if(ctc > branchStats[branch].highestCTC) branchStats[branch].highestCTC = ctc;
            });
        }
      }
    });

    const averageCTC = totalOffers > 0 ? totalCTCProduct / totalOffers : 0;
    if (lowestCTC === Infinity) lowestCTC = 0;

    const stats: PlacementStats = {
      totalOffers,
      averageCTC,
      highestCTC,
      lowestCTC,
      companiesCount,
      ppoCount,
    };

    const chartData: ChartData[] = [
      { name: '> 40 LPA', offers: filteredData.filter(d => d.CTC > 40).reduce((acc, d) => acc + d.Offers, 0) },
      { name: '30-40 LPA', offers: filteredData.filter(d => d.CTC >= 30 && d.CTC <= 40).reduce((acc, d) => acc + d.Offers, 0) },
      { name: '20-30 LPA', offers: filteredData.filter(d => d.CTC >= 20 && d.CTC < 30).reduce((acc, d) => acc + d.Offers, 0) },
      { name: '10-20 LPA', offers: filteredData.filter(d => d.CTC >= 10 && d.CTC < 20).reduce((acc, d) => acc + d.Offers, 0) },
      { name: '< 10 LPA', offers: filteredData.filter(d => d.CTC > 0 && d.CTC < 10).reduce((acc, d) => acc + d.Offers, 0) },
    ].filter(d => d.offers > 0);

    const branchData: BranchData[] = Object.entries(branchStats).map(([name, stats]) => ({
        name,
        offers: stats.totalOffers,
        highestCTC: stats.highestCTC,
        averageCTC: stats.totalOffers > 0 ? stats.totalCTCProduct / stats.totalOffers : 0,
    })).sort((a,b) => b.highestCTC - a.highestCTC);


    return { data: filteredData, stats, chartData, branchData, lastModified };
  } catch (error) {
    console.error("Error fetching or parsing placement data:", error);
    return { 
      data: [], 
      stats: { totalOffers: 0, averageCTC: 0, highestCTC: 0, lowestCTC: 0, companiesCount: 0, ppoCount: 0 },
      chartData: [],
      branchData: [],
      lastModified: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) 
    };
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const { stats, lastModified } = await getPlacementData();
  const title = `IIT Patna Placements 2026 & 2025 (Live): Highest CTC ₹${stats.highestCTC} LPA`;
  const description = `Get live, automatically updated IIT Patna Placements 2026 data. Track company offers, highest/average packages, branch stats (CSE, ECE), and see discussion on 2025 placements. Last updated: ${lastModified}.`;

  return {
    title,
    description,
    keywords: [
      "IIT Patna Placements 2026", "IIT Patna", "live placement data", "B.Tech placements",
      "IIT Patna CSE placements", "IIT Patna ECE placements", "IIT Patna Mechanical placements",
      "highest package IIT Patna", "average package IIT Patna", "placement statistics 2026",
      "IIT Patna placement report", "2026 batch placements", "top recruiters IIT Patna",
      "Aditya Boudh", "FocusFlow", "IIT Patna placements live tracker", "IIT Patna Placements 2025",
      "Btechtards Reddit", "Google placements IIT Patna", "Microsoft placements IIT Patna"
    ],
    openGraph: {
        title,
        description,
        url: `${siteUrl}/iit-patna-placement-2026`,
        images: [`${siteUrl}/og-iit-patna-placements.png`], 
    },
    twitter: {
        title: `Live IIT Patna Placements 2026 | B.Tech`,
        description,
        images: [`${siteUrl}/twitter-iit-patna-placements.png`], 
    },
    alternates: {
        canonical: `${siteUrl}/iit-patna-placement-2026`,
    },
  };
}

export default async function IITPatnaPlacementPage() {
  const { data, stats, chartData, branchData, lastModified } = await getPlacementData();
  
  const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What is the highest package for IIT Patna Placements 2026?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `As of the latest update on ${lastModified}, the highest package (CTC) offered to the B.Tech 2026 batch at IIT Patna is ₹${stats.highestCTC} Lakhs Per Annum (LPA).`
        }
      },{
        "@type": "Question",
        "name": "What is the average package for IIT Patna Placements 2026?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `The current average package (CTC) for the IIT Patna B.Tech 2026 batch is ₹${stats.averageCTC.toFixed(2)} LPA, based on a total of ${stats.totalOffers} offers. This data is updated automatically.`
        }
      },{
          "@type": "Question",
          "name": "How is the placement for CSE at IIT Patna for the 2026 batch?",
          "acceptedAnswer": {
              "@type": "Answer",
              "text": "The placement data for Computer Science and Engineering (CSE) and other branches is actively being updated. This page includes a detailed branch-wise breakdown table showing offers, highest CTC, and average CTC for each specialization as the data becomes available."
          }
      }, {
          "@type": "Question",
          "name": "Is this IIT Patna placement data official?",
          "acceptedAnswer": {
              "@type": "Answer",
              "text": "This data is compiled from publicly available resources and is updated automatically from a source file for the B.Tech 2026 batch. While we strive for accuracy, for official announcements, please refer to the IIT Patna Training and Placement Cell."
          }
      }]
  };
  
  const datasetSchema = {
      "@context": "https://schema.org",
      "@type": "Dataset",
      "name": `IIT Patna B.Tech Placements 2026 (Live Data)`,
      "description": `A live, automatically updated dataset of company-wise placement offers for the Indian Institute of Technology, Patna (IITP) B.Tech graduating class of 2026. Includes company names, Cost to Company (CTC) in Lakhs Per Annum (LPA), number of offers, and Pre-Placement Offer (PPO) status. Last updated on ${lastModified}.`,
      "url": `${siteUrl}/iit-patna-placement-2026`,
      "keywords": [
          "IIT Patna", "Placements", "Engineering", "B.Tech", "2026 Batch", "Salary Data", "Recruitment"
      ],
      "creator": {
          "@type": "Person",
          "name": "Aditya Boudh"
      },
      "license": "https://creativecommons.org/publicdomain/zero/1.0/"
  }


  return (
    <>
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Script id="dataset-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }} />
      <IITPatnaPlacementClient 
        placementData={data} 
        stats={stats} 
        chartData={chartData}
        branchData={branchData}
        lastModified={lastModified}
      />
    </>
  );
}
