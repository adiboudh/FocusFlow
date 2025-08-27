
import type { Metadata } from 'next';
import axios from 'axios';
import * as XLSX from 'xlsx';
import IITPatnaPlacementClient from './IITPatnaPlacementClient';

const siteUrl = 'https://achievewithfocus.com';

export const revalidate = 3600; // Revalidate every hour

export interface PlacementData {
  Company: string;
  CTC: number;
  Offers: number;
  PPO: string;
  Remarks: string;
}

export interface PlacementStats {
  totalOffers: number;
  averageCTC: number;
  highestCTC: number;
  lowestCTC: number;
}

async function getPlacementData(): Promise<{ data: PlacementData[], stats: PlacementStats, lastModified: string }> {
  try {
    const fileUrl = 'https://raw.githubusercontent.com/officialadityaaa/resources/main/placements_corrected_2026.xlsx';
    
    // Get last modified date from GitHub API
    const repoApiUrl = 'https://api.github.com/repos/officialadityaaa/resources/commits?path=placements_corrected_2026.xlsx&page=1&per_page=1';
    const commitResponse = await axios.get(repoApiUrl);
    const lastModified = commitResponse.data[0]?.commit?.author?.date 
      ? new Date(commitResponse.data[0].commit.author.date).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
      : new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

    // Fetch the Excel file
    const response = await axios.get(fileUrl, { responseType: 'arraybuffer' });
    const workbook = XLSX.read(response.data);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

    // Sanitize data to be plain objects and handle the 'CTC (LPA)' key
    const sanitizedData: PlacementData[] = jsonData.map(row => ({
        Company: row.Company || 'N/A',
        CTC: Number(row['CTC (LPA)']) || 0,
        Offers: Number(row.Offers) || 0,
        PPO: row.PPO || 'N/A',
        Remarks: row.Remarks || '',
    }));


    let totalOffers = 0;
    let totalCTC = 0;
    let highestCTC = 0;
    let lowestCTC = Infinity;

    sanitizedData.forEach(row => {
      const offers = row.Offers;
      const ctc = row.CTC;
      
      totalOffers += offers;
      if (ctc > 0) {
        totalCTC += ctc * offers;
        if (ctc > highestCTC) highestCTC = ctc;
        if (ctc < lowestCTC) lowestCTC = ctc;
      }
    });

    const averageCTC = totalOffers > 0 ? totalCTC / totalOffers : 0;
    if (lowestCTC === Infinity) lowestCTC = 0;

    const stats: PlacementStats = {
      totalOffers,
      averageCTC,
      highestCTC,
      lowestCTC,
    };

    return { data: sanitizedData, stats, lastModified };
  } catch (error) {
    console.error("Error fetching or parsing placement data:", error);
    // Return empty state on error
    return { 
      data: [], 
      stats: { totalOffers: 0, averageCTC: 0, highestCTC: 0, lowestCTC: 0 },
      lastModified: new Date().toLocaleString() 
    };
  }
}


export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Live IIT Patna Placements 2026 (B.Tech) | FocusFlow",
    description: "Get the latest and live data for IIT Patna B.Tech placements for the 2026 batch. See company-wise offers, CTC, PPO status, and detailed statistics. Updated automatically.",
    keywords: [
      "IIT Patna Placements 2026", "IIT Patna", "placements", "B.Tech placements", "live placement data",
      "IIT Patna CSE placements", "IIT Patna ECE placements", "IIT Patna Mechanical placements",
      "highest package IIT Patna", "average package IIT Patna", "placement statistics", "2026 batch",
      "FocusFlow", "Aditya Boudh"
    ],
    openGraph: {
        title: "Live IIT Patna Placements 2026 | B.Tech Batch",
        description: "Track live placement statistics for IIT Patna's 2026 B.Tech batch, including highest/average CTC and company offers.",
        url: `${siteUrl}/iit-patna-placement-2026`,
        images: [`${siteUrl}/og-iit-patna-placements.png`], 
    },
    twitter: {
        title: "Live IIT Patna Placements 2026 (B.Tech)",
        description: "Up-to-date placement data for IIT Patna's 2026 graduating class.",
        images: [`${siteUrl}/twitter-iit-patna-placements.png`], 
    },
    alternates: {
        canonical: `${siteUrl}/iit-patna-placement-2026`,
    },
  };
}

export default async function IITPatnaPlacementPage() {
  const { data, stats, lastModified } = await getPlacementData();
  
  return (
    <IITPatnaPlacementClient 
      placementData={data} 
      stats={stats} 
      lastModified={lastModified}
    />
  );
}
