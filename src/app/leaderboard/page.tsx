// src/app/leaderboard/page.tsx
import type { Metadata } from 'next';
import LeaderboardClient from './LeaderboardClient';
import { getLeaderboard } from '@/app/actions/leaderboardActions';

export const metadata: Metadata = {
  title: 'FocusFlow Leaderboard',
  description: 'See how you rank against other focused minds. Track weekly and monthly progress.',
};

// This page will use dynamic rendering to ensure fresh data
export const revalidate = 60; // Revalidate every 60 seconds

export default async function LeaderboardPage() {
  // Fetch initial data on the server
  const initialWeeklyData = await getLeaderboard('weekly');
  const initialMonthlyData = await getLeaderboard('monthly');

  return (
    <LeaderboardClient
      initialWeeklyData={initialWeeklyData}
      initialMonthlyData={initialMonthlyData}
    />
  );
}
