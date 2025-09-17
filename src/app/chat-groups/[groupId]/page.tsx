// src/app/chat-groups/[groupId]/page.tsx
import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getChatGroupDetails } from '@/lib/firebase/firestore';
import ChatRoomClient from '@/components/chat/ChatRoomClient';

export default async function ChatRoomPage({ params }: { params: { groupId: string } }) {
  const { groupId } = params;

  // Check for the access cookie. If it doesn't exist, redirect back to the main page.
  const cookieName = `group_access_${groupId}`;
  const cookieStore = cookies();
  const hasAccess = cookieStore.has(cookieName);

  if (!hasAccess) {
    redirect('/chat-groups');
  }

  const groupDetails = await getChatGroupDetails(groupId);

  if (!groupDetails) {
    redirect('/chat-groups?error=not_found');
  }

  return <ChatRoomClient groupId={groupId} groupTitle={groupDetails.title} />;
}
