
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Navbar from '@/components/layout/Navbar'; 
import { useAuth } from '@/contexts/AuthContext';
import { getLeaderboard } from '@/app/actions/leaderboardActions';
import { type LeaderboardEntry } from '@/lib/firebase/firestore';
import { Loader2, Trophy, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from '@/components/ui/progress';
import Footer from '@/components/layout/Footer';


interface LeaderboardClientProps {
  initialWeeklyData: LeaderboardEntry[];
  initialMonthlyData: LeaderboardEntry[];
}

export default function LeaderboardClient({ initialWeeklyData, initialMonthlyData }: LeaderboardClientProps) {
  const { user } = useAuth();
  const [weeklyData, setWeeklyData] = useState(initialWeeklyData);
  const [monthlyData, setMonthlyData] = useState(initialMonthlyData);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly'>('weekly');

  const fetchData = async (timeframe: 'weekly' | 'monthly') => {
    setIsLoading(true);
    try {
      const data = await getLeaderboard(timeframe);
      if (timeframe === 'weekly') {
        setWeeklyData(data);
      } else {
        setMonthlyData(data);
      }
    } catch (error) {
      console.error("Failed to fetch leaderboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      fetchData(activeTab);
    }, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, [activeTab]);

  const LeaderboardTable = ({ data }: { data: LeaderboardEntry[] }) => {
    if (isLoading) {
      return <div className="flex justify-center items-center h-64"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
    }

    if (data.length === 0) {
      return <div className="text-center py-10 text-muted-foreground">No focus sessions logged for this period yet. Be the first!</div>;
    }

    const maxHours = data[0]?.totalHours || 1;

    return (
      <div className="space-y-4">
        {data.map((entry) => (
          <div key={entry.userId} className={cn("flex items-center p-3 rounded-lg transition-all", user?.uid === entry.userId ? "bg-primary/20 border border-primary shadow-lg scale-105" : "bg-card/60")}>
            <div className="flex items-center w-12 shrink-0">
               <span className="text-xl font-bold text-primary w-6 text-center">{entry.rank}</span>
               {entry.rank === 1 && <Crown className="h-5 w-5 text-yellow-400 ml-1" />}
            </div>
            <Avatar className="h-10 w-10 mx-4">
              <AvatarImage src={entry.photoURL || undefined} alt={entry.displayName} />
              <AvatarFallback>{entry.displayName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <p className="font-semibold truncate">{entry.displayName}</p>
              <Progress value={(entry.totalHours / maxHours) * 100} className="h-2 mt-1" indicatorClassName="progress-fill-animated" />
            </div>
            <div className="w-24 text-right ml-4 shrink-0">
              <p className="font-bold text-lg text-primary">{entry.totalHours.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">hours</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar active="Leaderboard" />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
            <Trophy className="mr-3 h-8 w-8" />
            Focus Leaderboard
          </h1>
          <p className="text-foreground/80 pt-1 text-sm sm:text-base">
            See who's achieving the deepest focus this week and month.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'weekly' | 'monthly')} className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto">
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="weekly" className="mt-6">
            <LeaderboardTable data={weeklyData} />
          </TabsContent>
          <TabsContent value="monthly" className="mt-6">
            <LeaderboardTable data={monthlyData} />
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
}
