// src/app/chat-groups/page.tsx
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ChatGroupClient from '@/components/chat/ChatGroupClient';

export default function ChatGroupsPage() {
  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black tracking-wider text-gradient-cyberpunk">
            FocusFlow Chat Groups
          </h1>
          <p className="text-foreground/80 pt-1">
            Create or join a group to discuss topics and collaborate.
          </p>
        </div>
        <ChatGroupClient />
      </main>
      <Footer />
    </div>
  );
}
