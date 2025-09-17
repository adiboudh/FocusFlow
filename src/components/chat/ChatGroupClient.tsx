// src/components/chat/ChatGroupClient.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardDescription, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, PlusCircle, Lock, Users } from 'lucide-react';
import { type ChatGroup, listenForChatGroups } from '@/lib/firebase/firestore';
import { createChatGroup, verifyGroupPassword } from '@/app/actions/chatActions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext'; // Import useAuth
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function ChatGroupClient() {
  const [groups, setGroups] = useState<ChatGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [isJoining, setIsJoining] = useState<string | null>(null); // Store groupId being joined
  const [password, setPassword] = useState('');
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useAuth(); // Get user from auth context

  useEffect(() => {
    const unsubscribe = listenForChatGroups((newGroups) => {
      setGroups(newGroups);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateGroup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsCreating(true);
    const formData = new FormData(event.currentTarget);
    const result = await createChatGroup(formData);
    
    if (result.success) {
      toast({ title: 'Success', description: 'Chat group created successfully.' });
      document.getElementById('close-create-dialog')?.click();
    } else if (result.error) {
       toast({ title: 'Error', description: typeof result.error === 'string' ? result.error : 'Please check the form for errors.', variant: 'destructive' });
    }
    setIsCreating(false);
  };
  
  const handleJoinGroup = async () => {
      if (!isJoining || !password.trim()) {
          toast({ title: 'Error', description: 'Password is required.', variant: 'destructive' });
          return;
      }
      const groupId = isJoining;
      setIsJoining('loading'); // Set a loading state
      const result = await verifyGroupPassword(groupId, password);
      
      if (result.success) {
          toast({ title: 'Success', description: 'Joining group...' });
          router.push(`/chat-groups/${groupId}`);
      } else {
          toast({ title: 'Error', description: result.error, variant: 'destructive' });
          setIsJoining(groupId); // Reset to the groupId to allow re-entry
      }
      setPassword('');
  };

  const CreateGroupButton = () => (
     <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="btn-light-sweep" disabled={!user}>
                <PlusCircle className="mr-2" /> Create Group
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <form onSubmit={handleCreateGroup}>
              <AlertDialogHeader>
                <AlertDialogTitle>Create a New Chat Group</AlertDialogTitle>
                <AlertDialogDescription>
                  Your new group will be password-protected. Choose a title and a memorable password.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Group Title</Label>
                  <Input id="title" name="title" placeholder="e.g., JEE Advanced Physics" required disabled={isCreating} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" name="password" type="password" placeholder="••••••••" required disabled={isCreating}/>
                </div>
              </div>
              <AlertDialogFooter>
                <AlertDialogCancel id="close-create-dialog">Cancel</AlertDialogCancel>
                <Button type="submit" disabled={isCreating}>
                  {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Create
                </Button>
              </AlertDialogFooter>
            </form>
          </AlertDialogContent>
        </AlertDialog>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-end items-center mb-4 gap-2">
        {!user && (
            <p className="text-sm text-muted-foreground">
                Please <Link href="/login" className="underline text-primary">sign in</Link> to create a group.
            </p>
        )}
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    {/* This div is necessary for the tooltip to work on a disabled button */}
                    <div> 
                        <CreateGroupButton />
                    </div>
                </TooltipTrigger>
                {!user && (
                    <TooltipContent>
                        <p>You must be logged in to create a group.</p>
                    </TooltipContent>
                )}
            </Tooltip>
        </TooltipProvider>
      </div>

       <AlertDialog open={!!isJoining && isJoining !== 'loading'} onOpenChange={() => { setPassword(''); setIsJoining(null); }}>
          <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Enter Password to Join</AlertDialogTitle>
                <AlertDialogDescription>
                  This group is password-protected. Please enter the password to continue.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <div className="py-4">
                 <Label htmlFor="join-password">Password</Label>
                 <Input id="join-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                 <Button onClick={handleJoinGroup} disabled={isJoining === 'loading'}>
                    {isJoining === 'loading' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Join Group
                </Button>
              </AlertDialogFooter>
          </AlertDialogContent>
       </AlertDialog>


      {isLoading ? (
        <div className="flex justify-center items-center py-16"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>
      ) : groups.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-lg font-semibold">No groups found</p>
          <p>Be the first to create a chat group!</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <Card key={group.id} className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 bg-card/60 backdrop-blur-sm border-primary/20 hover:border-primary/40" onClick={() => setIsJoining(group.id)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                    <Users className="h-8 w-8 text-primary" />
                    <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardTitle className="pt-4 group-hover:text-primary transition-colors">{group.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Click to join this group</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
