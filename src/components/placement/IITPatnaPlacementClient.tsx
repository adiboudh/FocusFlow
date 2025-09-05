'use client';

import React, { useMemo, useState } from 'react';
import type { PlacementData, PlacementStats, ChartData, BranchData } from '@/app/iit-patna-placement-2026/page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from '@/components/ui/table';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { cn } from '@/lib/utils';
import { Building, TrendingUp, Briefcase, Award, CheckCircle, ExternalLink, Search, Download, Share2, Filter } from 'lucide-react';
import dynamic from 'next/dynamic';

const CTCBarChart = dynamic(() => import('./CTCBarChart'), { ssr: false });

interface IITPatnaPlacementClientProps {
  placementData: PlacementData[];
  stats: PlacementStats;
  chartData: ChartData[];
  branchData: BranchData[];
  lastModified: string;
}

const StatCard = ({
  icon: Icon,
  title,
  value,
  description,
  className,
}: {
  icon: React.ElementType;
  title: string;
  value: string | number;
  description: string;
  className?: string;
}) => (
  <Card className={cn('bg-card/70 border-primary/20 transform transition-transform duration-300 hover:-translate-y-1', className)}>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-primary">{title}</CardTitle>
      <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold text-foreground">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const CHART_COLORS = ['#6D72FF', '#22C55E', '#F59E0B', '#FB923C', '#0EA5E9', '#A78BFA', '#10B981'];

function formatCTC(ctc: number) {
  // e.g. ₹23.5 LPA with Indian locale grouping
  const nf = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
  return `₹${nf.format(ctc)} LPA`;
}

function formatInt(n: number) {
  return new Intl.NumberFormat('en-IN').format(n);
}

export default function IITPatnaPlacementClient({
  placementData,
  stats,
  chartData,
  branchData,
  lastModified,
}: IITPatnaPlacementClientProps) {
  // UI state for search, filters, sorting
  const [query, setQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState<string>('All');
  const [ppoOnly, setPpoOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'CTC' | 'Offers' | 'Company'>('CTC');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const allBranches = useMemo(() => ['All', ...Array.from(new Set(branchData.map((b) => b.name)))], [branchData]);

  const filteredSortedCompanies = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    let rows = placementData.filter((row) => {
      const matchesQuery = !lowerQuery || row.Company.toLowerCase().includes(lowerQuery);
      const matchesBranch =
        branchFilter === 'All' ||
        (row.Branch && row.Branch.some((b) => b.toLowerCase() === branchFilter.toLowerCase()));
      const matchesPPO = !ppoOnly || row.PPO.toLowerCase() === 'yes';
      return matchesQuery && matchesBranch && matchesPPO;
    });

    rows = rows.sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      if (sortBy === 'CTC') return (a.CTC - b.CTC) * dir;
      if (sortBy === 'Offers') return (a.Offers - b.Offers) * dir;
      return a.Company.localeCompare(b.Company) * dir;
    });

    return rows;
  }, [placementData, query, branchFilter, ppoOnly, sortBy, sortDir]);

  const handleSort = (key: 'CTC' | 'Offers' | 'Company') => {
    if (sortBy === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(key);
      setSortDir('desc');
    }
  };

  const exportCSV = () => {
    const header = ['Company', 'CTC (LPA)', 'Offers', 'PPO', 'Remarks', 'Branches'];
    const rows = filteredSortedCompanies.map((r) => [
      `"${r.Company.replaceAll('"', '""')}"`,
      r.CTC,
      r.Offers,
      r.PPO,
      `"${(r.Remarks || '').replaceAll('"', '""')}"`,
      `"${(r.Branch || []).join(', ').replaceAll('"', '""')}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `iitp-placements-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sharePage = async () => {
    const shareData = {
      title: 'IIT Patna Placements 2026 (Live)',
      text: 'Live tracker for IIT Patna B.Tech 2026 placements: highest/average CTC, company-wise, branch-wise.',
      url: typeof window !== 'undefined' ? window.location.href : '',
    };
    if ((navigator as any).share) {
      try {
        await (navigator as any).share(shareData);
      } catch {
        // no-op
      }
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar active="IIT Patna Placements" />
      <main className="flex-grow">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
          <div className="container mx-auto px-4 py-10 sm:py-14">
            <header className="text-center">
              <h1 className="text-3xl sm:text-4xl font-black tracking-wider text-gradient-cyberpunk inline-flex items-center justify-center">
                <Building className="mr-3 h-8 w-8" aria-hidden="true" />
                IIT Patna Placements 2026 (Live) — With 2025 Context
              </h1>
              <p className="text-foreground/80 pt-3 text-base sm:text-lg max-w-3xl mx-auto">
                Live, automatically updated dashboard for IIT Patna B.Tech 2026 placements: highest, average,
                company-wise offers, and branch-wise insights.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                <strong>Last Updated:</strong> {lastModified}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Note: Data is compiled from public sources for the 2026 B.Tech batch. For official figures, please contact the IIT Patna T&P cell.
              </p>

              <div className="mt-5 flex items-center justify-center gap-2">
                <button onClick={exportCSV} className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CSV
                </button>
                <button onClick={sharePage} className="inline-flex items-center gap-2 rounded-md border border-primary/30 px-3 py-2 text-sm text-foreground hover:bg-primary/10">
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Share
                </button>
              </div>
            </header>
          </div>
        </section>

        {/* Key Highlights */}
        <section id="key-highlights" className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">Key Highlights</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatCard icon={Award} title="Highest CTC" value={formatCTC(stats.highestCTC)} description="Maximum package offered" />
            <StatCard icon={TrendingUp} title="Average CTC" value={formatCTC(stats.averageCTC)} description={`Across ${formatInt(stats.totalOffers)} total offers`} />
            <StatCard icon={Briefcase} title="Total Offers" value={formatInt(stats.totalOffers)} description={`${formatInt(stats.companiesCount)} companies participated`} />
          </div>
        </section>

        {/* Filters */}
        <section className="container mx-auto px-4 pb-4">
          <Card className="bg-card/60">
            <CardHeader className="flex flex-row items-center gap-3">
              <Filter className="h-5 w-5 text-accent" aria-hidden="true" />
              <CardTitle>Refine Results</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search company..."
                  className="w-full rounded-md border border-border bg-background pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search company"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-muted-foreground">Branch</label>
                <select
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  value={branchFilter}
                  onChange={(e) => setBranchFilter(e.target.value)}
                  aria-label="Filter by branch"
                >
                  {allBranches.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="ppoOnly"
                  type="checkbox"
                  checked={ppoOnly}
                  onChange={(e) => setPpoOnly(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                  aria-checked={ppoOnly}
                />
                <label htmlFor="ppoOnly" className="text-sm">
                  Show PPO only
                </label>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-xs text-muted-foreground">Sort</label>
                <select
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  value={`${sortBy}:${sortDir}`}
                  onChange={(e) => {
                    const [key, dir] = e.target.value.split(':') as any;
                    setSortBy(key);
                    setSortDir(dir);
                  }}
                  aria-label="Sort results"
                >
                  <option value="CTC:desc">CTC (High → Low)</option>
                  <option value="CTC:asc">CTC (Low → High)</option>
                  <option value="Offers:desc">Offers (High → Low)</option>
                  <option value="Offers:asc">Offers (Low → High)</option>
                  <option value="Company:asc">Company (A → Z)</option>
                  <option value="Company:desc">Company (Z → A)</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Chart */}
        {chartData.length > 0 && (
          <section id="ctc-distribution" className="container mx-auto px-4 py-6">
            <h2 className="text-2xl font-bold text-primary mb-4 text-center">CTC Distribution of Offers</h2>
            <Card className="bg-card/60 p-4">
              <CTCBarChart chartData={chartData} colors={CHART_COLORS} />
            </Card>
          </section>
        )}

        {/* Branch-wise */}
        {branchData.length > 0 && (
          <section id="branch-wise-stats" className="container mx-auto px-4 py-6">
            <h2 className="text-2xl font-bold text-primary mb-4 text-center">Branch-wise Placement Snapshot</h2>
            <div className="overflow-x-auto">
              <Table>
                <caption className="sr-only">Branch-wise placement statistics</caption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Branch</TableHead>
                    <TableHead className="text-right">Total Offers</TableHead>
                    <TableHead className="text-right">Highest CTC</TableHead>
                    <TableHead className="text-right">Average CTC</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {branchData.map((row) => (
                    <TableRow key={row.name} className="hover:bg-primary/10">
                      <TableCell className="font-medium">{row.name}</TableCell>
                      <TableCell className="text-right">{formatInt(row.offers)}</TableCell>
                      <TableCell className="text-right font-semibold text-primary">{formatCTC(row.highestCTC)}</TableCell>
                      <TableCell className="text-right">{formatCTC(row.averageCTC)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        )}

        {/* Company table */}
        <section id="company-wise-details" className="container mx-auto px-4 py-6">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">Company-wise Placement Details</h2>
          <div className="overflow-x-auto rounded-lg border border-primary/20">
            <Table>
              <caption className="sr-only">Company-wise offers, CTC and PPO</caption>
              <TableHeader>
                <TableRow>
                  <TableHead
                    role="button"
                    onClick={() => handleSort('Company')}
                    aria-sort={sortBy === 'Company' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                  >
                    Company
                  </TableHead>
                  <TableHead
                    className="text-right cursor-pointer"
                    onClick={() => handleSort('CTC')}
                    aria-sort={sortBy === 'CTC' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                  >
                    CTC
                  </TableHead>
                  <TableHead
                    className="text-right cursor-pointer"
                    onClick={() => handleSort('Offers')}
                    aria-sort={sortBy === 'Offers' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                  >
                    Offers
                  </TableHead>
                  <TableHead className="text-center">PPO</TableHead>
                  <TableHead>Remarks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSortedCompanies.map((row, index) => (
                  <TableRow key={`${row.Company}-${index}`} className="hover:bg-primary/10">
                    <TableCell className="font-medium">{row.Company}</TableCell>
                    <TableCell className="text-right font-semibold text-primary">{formatCTC(row.CTC)}</TableCell>
                    <TableCell className="text-right">{formatInt(row.Offers)}</TableCell>
                    <TableCell className="text-center">
                      {row.PPO.toLowerCase() === 'yes' ? (
                        <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                          <CheckCircle className="h-4 w-4" aria-hidden="true" /> Yes
                        </span>
                      ) : (
                        'No'
                      )}
                    </TableCell>
                    <TableCell className="max-w-[400px] whitespace-pre-wrap">{row.Remarks}</TableCell>
                  </TableRow>
                ))}
                {filteredSortedCompanies.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-6">
                      No results. Try changing filters or clearing search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </section>

        {/* 2025 context */}
        <section id="2025-discussion" className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">Context: IIT Patna Placements 2025</h2>
          <Card className="bg-card/60">
            <CardHeader>
              <CardTitle>Community Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">
                For additional context and community discussion on the previous placement season (2024–25),
                this thread on the Btechtards subreddit provides student perspectives that complement official data.
              </p>
              <a
                href="https://www.reddit.com/r/Btechtards/comments/1maw5b1/iit_patna_cse_placements_202425_incomplete/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center text-primary hover:text-accent font-semibold"
              >
                View the Reddit Discussion <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </CardContent>
          </Card>
        </section>

        {/* FAQ */}
        <section id="faq" className="container mx-auto px-4 pb-12">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">Frequently Asked Questions (FAQ)</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <Card className="bg-card/60">
              <CardHeader>
                <CardTitle>What is the highest package for IIT Patna Placements 2026?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  As of {lastModified}, the highest package offered to the B.Tech 2026 batch at IIT Patna is{' '}
                  <strong>{formatCTC(stats.highestCTC)}</strong>.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/60">
              <CardHeader>
                <CardTitle>What is the average package for IIT Patna Placements 2026?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  The current average package for the 2026 batch is{' '}
                  <strong>{formatCTC(stats.averageCTC)}</strong>, based on{' '}
                  <strong>{formatInt(stats.totalOffers)}</strong> offers. This data is updated automatically.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/60">
              <CardHeader>
                <CardTitle>How are the placements for CSE at IIT Patna for the 2026 batch?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  See the branch-wise breakdown above. As data arrives, it includes offers, highest CTC, and average CTC for
                  each specialization, including CSE.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/60">
              <CardHeader>
                <CardTitle>Is this placement data official?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  The data is compiled from publicly available resources and updated automatically from a source file for the
                  2026 batch. For official announcements, please refer to the IIT Patna Training and Placement Cell.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
