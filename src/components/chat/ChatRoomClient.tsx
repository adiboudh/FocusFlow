// src/components/chat/ChatRoomClient.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, Send } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { type ChatMessage, listenForMessages, sendMessage } from '@/lib/firebase/firestore';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ChatRoomClientProps {
  groupId: string;
  groupTitle: string;
}

export default function ChatRoomClient({ groupId, groupTitle }: ChatRoomClientProps) {
  const { user, loading: authLoading } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (groupId) {
      const unsubscribe = listenForMessages(groupId, (newMessages) => {
        setMessages(newMessages);
        setIsLoading(false);
      });
      return () => unsubscribe();
    }
  }, [groupId]);
  
  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            setTimeout(() => {
                viewport.scrollTop = viewport.scrollHeight;
            }, 100);
        }
    }
  }, [messages]);


  const handleSendMessage = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!newMessage.trim() || !user || isSending) return;

    setIsSending(true);
    try {
      await sendMessage(groupId, newMessage.trim(), user);
      setNewMessage('');
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsSending(false);
    }
  };

  if (authLoading || isLoading) {
     return <div className="flex justify-center items-center h-screen"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
  }

  return (
    <div className="min-h-screen w-screen flex flex-col">
        <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-sm border-b border-primary/20">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div>
                     <Button variant="link" asChild className="p-0 text-primary hover:text-primary/80">
                        <Link href="/chat-groups">← Back to Groups</Link>
                    </Button>
                    <h1 className="text-xl font-bold text-gradient-cyberpunk">{groupTitle}</h1>
                </div>
            </div>
        </header>

        <main className="flex-grow flex flex-col container mx-auto px-4 py-4">
           <ScrollArea ref={scrollAreaRef} className="flex-grow w-full mb-4 pr-4">
                {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        Be the first to send a message!
                    </div>
                ) : (
                    messages.map((msg) => (
                        <div key={msg.id} className={cn("flex items-start gap-3 my-4", user?.uid === msg.user.uid && "flex-row-reverse")}>
                            <Avatar>
                                <AvatarImage src={msg.user.photoURL || undefined} />
                                <AvatarFallback>{msg.user.displayName?.[0] || 'U'}</AvatarFallback>
                            </Avatar>
                            <div className={cn("rounded-lg p-3 max-w-sm", user?.uid === msg.user.uid ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                <div className={cn("flex items-baseline gap-2", user?.uid === msg.user.uid && "flex-row-reverse")}>
                                     <p className="text-sm font-semibold">{msg.user.displayName}</p>
                                    <p className="text-xs text-muted-foreground">{formatDistanceToNow(msg.createdAt.toDate(), { addSuffix: true })}</p>
                                </div>
                                <p className="whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </div>
                    ))
                )}
           </ScrollArea>
           
            <footer className="sticky bottom-0 bg-background py-2">
                {user ? (
                    <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                        <Input 
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type your message..."
                            disabled={isSending}
                            autoComplete="off"
                        />
                        <Button type="submit" size="icon" disabled={isSending || !newMessage.trim()}>
                            {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                        </Button>
                    </form>
                ) : (
                     <div className="text-center text-muted-foreground">
                        Please <Link href="/login" className="text-primary hover:underline">sign in</Link> to send messages.
                    </div>
                )}
            </footer>
        </main>
    </div>
  );
}
