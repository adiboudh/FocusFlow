// src/app/actions/leaderboardActions.ts
'use server';

import { getLeaderboardData as fetchLeaderboardData, type LeaderboardEntry } from '@/lib/firebase/firestore';

export async function getLeaderboard(timeframe: 'weekly' | 'monthly'): Promise<LeaderboardEntry[]> {
  try {
    const data = await fetchLeaderboardData(timeframe);
    return data;
  } catch (error) {
    console.error(`Error fetching ${timeframe} leaderboard:`, error);
    // In a real app, you might want more robust error handling or logging
    throw new Error(`Failed to fetch ${timeframe} leaderboard data.`);
  }
}
