
'use client';

import React from 'react';
import type { PlacementData, PlacementStats, ChartData, BranchData } from './page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Navbar from '@/components/layout/Navbar'; 
import { cn } from '@/lib/utils';
import { Building, TrendingUp, Briefcase, Award, CheckCircle, ExternalLink } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import Footer from '@/components/layout/Footer';

interface IITPatnaPlacementClientProps {
  placementData: PlacementData[];
  stats: PlacementStats;
  chartData: ChartData[];
  branchData: BranchData[];
  lastModified: string;
}

const StatCard = ({ icon: Icon, title, value, description, className }: { icon: React.ElementType, title: string, value: string | number, description: string, className?: string }) => (
  <Card className={cn("bg-card/70 border-primary/20 transform transition-transform duration-300 hover:-translate-y-1", className)}>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-primary">{title}</CardTitle>
      <Icon className="h-5 w-5 text-accent" />
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold text-foreground">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const CHART_COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE'];

export default function IITPatnaPlacementClient({ placementData, stats, chartData, branchData, lastModified }: IITPatnaPlacementClientProps) {
  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar active="IIT Patna Placements" />
      <main className="flex-grow container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
              <Building className="mr-3 h-8 w-8" />
              IIT Patna Placements 2026 (Live Tracker)
          </h1>
          <p className="text-foreground/80 pt-2 text-base sm:text-lg max-w-3xl mx-auto">
            An automatically updated, live dashboard tracking the placement statistics for the B.Tech 2026 batch, with insights from the 2025 season.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            <strong>Last Updated:</strong> {lastModified}
          </p>
           <p className="text-xs text-muted-foreground mt-1">
            Note: Data is compiled for the 2026 B.Tech batch. For official figures, contact the IIT Patna T&P cell.
          </p>
        </header>

        <section id="key-highlights" className="mb-8">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">Key Highlights</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatCard icon={Award} title="Highest CTC" value={`₹${stats.highestCTC} LPA`} description="Maximum package offered" className="lg:col-span-1" />
            <StatCard icon={TrendingUp} title="Average CTC" value={`₹${stats.averageCTC.toFixed(2)} LPA`} description={`Across ${stats.totalOffers} total offers`} className="lg:col-span-1" />
            <StatCard icon={Briefcase} title="Total Offers" value={stats.totalOffers} description={`${stats.companiesCount} companies participated`} className="lg:col-span-1" />
          </div>
        </section>

         <section id="ctc-distribution" className="mb-8">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">CTC Distribution of Offers</h2>
           <Card className="bg-card/60 p-4">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border)/0.5)" />
                <XAxis dataKey="name" stroke="hsl(var(--foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Legend />
                <Bar dataKey="offers" name="Number of Offers" fill="hsl(var(--primary))">
                   {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
           </Card>
         </section>
         
         {branchData.length > 0 && (
           <section id="branch-wise-stats" className="mb-8">
             <h2 className="text-2xl font-bold text-primary mb-4 text-center">Branch-wise Placement Snapshot</h2>
             <div className="overflow-x-auto">
               <Table>
                 <TableHeader>
                   <TableRow>
                     <TableHead>Branch</TableHead>
                     <TableHead className="text-right">Total Offers</TableHead>
                     <TableHead className="text-right">Highest CTC (LPA)</TableHead>
                     <TableHead className="text-right">Average CTC (LPA)</TableHead>
                   </TableRow>
                 </TableHeader>
                 <TableBody>
                   {branchData.map((row) => (
                     <TableRow key={row.name} className="hover:bg-primary/10">
                       <TableCell className="font-medium">{row.name}</TableCell>
                       <TableCell className="text-right">{row.offers}</TableCell>
                       <TableCell className="text-right font-semibold text-primary">{row.highestCTC.toFixed(2)}</TableCell>
                       <TableCell className="text-right">{row.averageCTC.toFixed(2)}</TableCell>
                     </TableRow>
                   ))}
                 </TableBody>
               </Table>
             </div>
           </section>
         )}

        <section id="company-wise-details">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">Company-wise Placement Details</h2>
          <div className="overflow-x-auto rounded-lg border border-primary/20">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Company</TableHead>
                  <TableHead className="text-right">CTC (LPA)</TableHead>
                  <TableHead className="text-right">Offers</TableHead>
                  <TableHead className="text-center">PPO</TableHead>
                  <TableHead>Remarks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {placementData.sort((a,b) => b.CTC - a.CTC).map((row, index) => (
                  <TableRow key={index} className="hover:bg-primary/10">
                    <TableCell className="font-medium">{row.Company}</TableCell>
                    <TableCell className="text-right font-semibold text-primary">{row.CTC}</TableCell>
                    <TableCell className="text-right">{row.Offers}</TableCell>
                    <TableCell className="text-center">
                      {row.PPO.toLowerCase() === 'yes' ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : 'No'}
                    </TableCell>
                    <TableCell>{row.Remarks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        <section id="2025-discussion" className="mt-12">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">Context: IIT Patna Placements 2025</h2>
          <Card className="bg-card/60">
            <CardHeader>
              <CardTitle>Community Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">
                For additional context and community discussion on the previous placement season (2024-25), a valuable thread can be found on the Btechtards subreddit. This discussion provides student perspectives and anecdotal information that complements the official data.
              </p>
              <a 
                href="https://www.reddit.com/r/Btechtards/comments/1maw5b1/iit_patna_cse_placements_202425_incomplete/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mt-4 inline-flex items-center text-primary hover:text-accent font-semibold"
              >
                View the Reddit Discussion <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </CardContent>
          </Card>
        </section>
        
         <section id="faq" className="mt-12">
              <h2 className="text-2xl font-bold text-primary mb-4 text-center">Frequently Asked Questions (FAQ)</h2>
              <div className="max-w-3xl mx-auto space-y-4">
                  <Card className="bg-card/60">
                      <CardHeader><CardTitle>What is the highest package for IIT Patna Placements 2026?</CardTitle></CardHeader>
                      <CardContent><p>As of {lastModified}, the highest package (CTC) offered to the B.Tech 2026 batch at IIT Patna is ₹{stats.highestCTC} LPA.</p></CardContent>
                  </Card>
                  <Card className="bg-card/60">
                      <CardHeader><CardTitle>What is the average package for IIT Patna Placements 2026?</CardTitle></CardHeader>
                      <CardContent><p>The current average package (CTC) for the IIT Patna B.Tech 2026 batch is ₹{stats.averageCTC.toFixed(2)} LPA, based on {stats.totalOffers} offers. This data is updated automatically.</p></CardContent>
                  </Card>
                   <Card className="bg-card/60">
                      <CardHeader><CardTitle>How are the placements for CSE at IIT Patna for the 2026 batch?</CardTitle></CardHeader>
                      <CardContent><p>This page includes a detailed branch-wise breakdown table showing offers, highest CTC, and average CTC for Computer Science & Engineering and other branches as the data becomes available.</p></CardContent>
                  </Card>
                  <Card className="bg-card/60">
                      <CardHeader><CardTitle>Is this IIT Patna placement data official?</CardTitle></CardHeader>
                      <CardContent><p>This data is compiled from publicly available resources and is updated automatically from a source file for the B.Tech 2026 batch. While we strive for accuracy, for official announcements, please refer to the IIT Patna Training and Placement Cell.</p></CardContent>
                  </Card>
              </div>
          </section>

      </main>
      <Footer />
    </div>
  );
}
