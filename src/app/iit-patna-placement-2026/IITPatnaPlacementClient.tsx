
'use client';

import React from 'react';
import type { PlacementData, PlacementStats } from './page';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Building, TrendingUp, BarChart2, Briefcase, Award } from 'lucide-react';

interface IITPatnaPlacementClientProps {
  placementData: PlacementData[];
  stats: PlacementStats;
  lastModified: string;
}

const StatCard = ({ icon: Icon, title, value, description }: { icon: React.ElementType, title: string, value: string, description: string }) => (
  <Card className="bg-card/70 border-primary/20">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-primary">{title}</CardTitle>
      <Icon className="h-5 w-5 text-accent" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold text-foreground">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

export default function IITPatnaPlacementClient({ placementData, stats, lastModified }: IITPatnaPlacementClientProps) {
  const isMobile = useIsMobile();
  const stickyHeaderFooterClass = "sticky z-51 backdrop-blur-sm bg-background-deep-space-end/50";

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader
          className={cn(
            "flex flex-row justify-between items-center p-3 border-b border-primary/20 flex-shrink-0",
            `${stickyHeaderFooterClass} top-0`
          )}
        >
          <CardTitle asChild className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
            <Link href="/">FocusFlow</Link>
          </CardTitle>
          <AppHeaderContent isMobile={isMobile} />
        </CardHeader>
        
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto">
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
                <Building className="mr-3 h-8 w-8" />
                IIT Patna Placements 2025-2026
            </h2>
            <p className="text-foreground/80 pt-1 text-sm sm:text-base">
              Live placement statistics for the B.Tech 2026 batch.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Note: Only 2026 Batch B.Tech details have been considered. Data Updated as on: {lastModified}.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <StatCard icon={Briefcase} title="Total Offers" value={stats.totalOffers.toString()} description="Including PPOs" />
            <StatCard icon={TrendingUp} title="Average CTC" value={`${stats.averageCTC.toFixed(2)} LPA`} description="Across all offers" />
            <StatCard icon={Award} title="Highest CTC" value={`${stats.highestCTC} LPA`} description="Maximum package offered" />
            <StatCard icon={BarChart2} title="Lowest CTC" value={`${stats.lowestCTC} LPA`} description="Minimum package offered" />
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>CTC (in LPA)</TableHead>
                  <TableHead>Offers</TableHead>
                  <TableHead>PPO</TableHead>
                  <TableHead>Remarks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {placementData.map((row, index) => (
                  <TableRow key={index} className="hover:bg-primary/10">
                    <TableCell className="font-medium">{row.Company}</TableCell>
                    <TableCell>{row.CTC}</TableCell>
                    <TableCell>{row.Offers}</TableCell>
                    <TableCell>{row.PPO}</TableCell>
                    <TableCell>{row.Remarks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
