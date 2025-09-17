// src/lib/firebase/firestore.ts
import { 
    getFirestore, 
    collection, 
    addDoc, 
    serverTimestamp, 
    getDocs, 
    query, 
    where, 
    Timestamp, 
    orderBy, 
    limit, 
    doc, 
    setDoc,
    onSnapshot,
    getDoc
} from 'firebase/firestore';
import { app } from './config';
import type { User } from 'firebase/auth';

export const db = getFirestore(app);

// Collections
const usersCollection = collection(db, 'users');
const focusSessionsCollection = collection(db, 'focusSessions');
const chatGroupsCollection = collection(db, 'chatGroups');


export interface FocusSession {
  userId: string;
  durationSeconds: number;
  endTime: Timestamp;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  totalHours: number;
  displayName: string;
  photoURL: string | null;
}

// ---- Chat Group Interfaces ----
export interface ChatGroup {
  id: string;
  title: string;
  password?: string; // It's here for the type, but we won't fetch it for the list
  createdAt: Timestamp;
  createdBy: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  createdAt: Timestamp;
  user: {
    uid: string;
    displayName: string | null;
    photoURL: string | null;
  };
}


// Add or update a user profile in Firestore
export const updateUserProfile = async (user: User) => {
  if (!user) return;
  const userRef = doc(db, 'users', user.uid);
  await setDoc(userRef, {
    displayName: user.displayName || user.email?.split('@')[0] || 'Anonymous', // Add a default display name
    email: user.email,
    photoURL: user.photoURL,
  }, { merge: true }); // Use merge to avoid overwriting existing fields
};

// Log a completed focus session
export const logFocusSession = async (session: Omit<FocusSession, 'endTime'>) => {
  await addDoc(focusSessionsCollection, {
    ...session,
    endTime: serverTimestamp(), // Use server timestamp for consistency
  });
};

// Get leaderboard data
export const getLeaderboardData = async (timeframe: 'weekly' | 'monthly'): Promise<LeaderboardEntry[]> => {
  const now = new Date();
  let startDate: Date;

  if (timeframe === 'weekly') {
    startDate = new Date(now.setDate(now.getDate() - 7));
  } else {
    startDate = new Date(now.setMonth(now.getMonth() - 1));
  }

  const startTimestamp = Timestamp.fromDate(startDate);

  // 1. Query focus sessions within the timeframe
  const sessionsQuery = query(
    focusSessionsCollection,
    where('endTime', '>=', startTimestamp)
  );
  const sessionsSnapshot = await getDocs(sessionsQuery);
  const sessions = sessionsSnapshot.docs.map(doc => doc.data() as FocusSession);

  // 2. Aggregate session durations by user
  const userTotals: { [userId: string]: number } = {};
  sessions.forEach(session => {
    if (!userTotals[session.userId]) {
      userTotals[session.userId] = 0;
    }
    userTotals[session.userId] += session.durationSeconds;
  });

  if (Object.keys(userTotals).length === 0) {
    return []; // No sessions in the timeframe
  }

  // 3. Fetch user profiles for the top users
  const userIds = Object.keys(userTotals);
  const usersQuery = query(usersCollection, where('__name__', 'in', userIds));
  const usersSnapshot = await getDocs(usersQuery);
  const userProfiles: { [userId: string]: { displayName: string, photoURL: string | null } } = {};
  usersSnapshot.forEach(doc => {
    userProfiles[doc.id] = {
      displayName: doc.data().displayName || 'Anonymous User',
      photoURL: doc.data().photoURL || null,
    };
  });

  // 4. Combine data and sort
  const leaderboard = Object.entries(userTotals)
    .map(([userId, totalSeconds]) => ({
      userId,
      totalHours: totalSeconds / 3600, // Convert to hours
      displayName: userProfiles[userId]?.displayName || 'Anonymous',
      photoURL: userProfiles[userId]?.photoURL || null,
    }))
    .sort((a, b) => b.totalHours - a.totalHours);

  // 5. Add rank
  return leaderboard.map((entry, index) => ({
    ...entry,
    rank: index + 1,
  }));
};

// ---- Chat Group Functions ----

export async function createChatGroup(title: string, password: string, createdBy: string) {
    // In a real app, you would hash the password before storing it.
    // For this prototype, we'll store it as-is for simplicity.
    await addDoc(chatGroupsCollection, {
        title,
        password: password,
        createdAt: serverTimestamp(),
        createdBy: createdBy,
    });
}

export function listenForChatGroups(callback: (groups: ChatGroup[]) => void) {
    const q = query(chatGroupsCollection, orderBy('createdAt', 'desc'));
    
    return onSnapshot(q, (querySnapshot) => {
        const groups = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        } as ChatGroup));
        callback(groups);
    });
}

export async function verifyChatGroupPassword(groupId: string, passwordAttempt: string): Promise<boolean> {
    const groupDocRef = doc(db, 'chatGroups', groupId);
    const groupDocSnap = await getDoc(groupDocRef);

    if (!groupDocSnap.exists()) {
        throw new Error('Group not found');
    }

    const groupData = groupDocSnap.data();
    return groupData.password === passwordAttempt;
}

export async function getChatGroupDetails(groupId: string): Promise<{ title: string } | null> {
    const groupDocRef = doc(db, 'chatGroups', groupId);
    const groupDocSnap = await getDoc(groupDocRef);

    if (groupDocSnap.exists()) {
        return { title: groupDocSnap.data().title };
    }
    return null;
}


// ---- Chat Message Functions ----

export function listenForMessages(groupId: string, callback: (messages: ChatMessage[]) => void) {
    const messagesCollection = collection(db, 'chatGroups', groupId, 'messages');
    const q = query(messagesCollection, orderBy('createdAt', 'asc'));

    return onSnapshot(q, (querySnapshot) => {
        const messages = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as ChatMessage));
        callback(messages);
    });
}

export async function sendMessage(groupId: string, text: string, user: User | null) {
    const messagesCollection = collection(db, 'chatGroups', groupId, 'messages');
    
    let userProfile;
    if (user) {
        userProfile = {
            uid: user.uid,
            displayName: user.displayName || 'Authenticated User',
            photoURL: user.photoURL,
        };
    } else {
        // Create a generic profile for anonymous users
        userProfile = {
            uid: 'anonymous_user',
            displayName: 'Anonymous',
            photoURL: null,
        };
    }

    await addDoc(messagesCollection, {
        text,
        createdAt: serverTimestamp(),
        user: userProfile,
    });
}
