// src/app/login/LoginClient.tsx
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { signInWithGoogle, signInWithEmail, signUpWithEmail } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { ChromeIcon, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { FirebaseError } from 'firebase/app';
import { cn } from '@/lib/utils';

export default function LoginClient() {
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Sign In state
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Sign Up state
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      const user = await signInWithGoogle();
      if (user) {
        toast({ title: 'Success', description: `Welcome back, ${user.displayName}!` });
        router.push('/');
        router.refresh(); // Ensures a clean navigation state after login
      }
    } catch (error) {
      if (error instanceof FirebaseError && error.code === 'auth/popup-closed-by-user') {
        toast({ title: 'Sign-in Canceled', description: 'The Google Sign-In popup was closed before completing.', variant: 'default' });
      } else if (error instanceof FirebaseError) {
        toast({ title: 'Google Sign-In Error', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Error', description: 'Failed to sign in with Google.', variant: 'destructive' });
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const user = await signInWithEmail(signInEmail, signInPassword);
      if (user) {
        toast({ title: 'Success', description: 'Signed in successfully.' });
        router.push('/');
        router.refresh();
      }
    } catch (error: any) {
      toast({ title: 'Error', description: error.message || 'Failed to sign in.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signUpPassword !== signUpConfirmPassword) {
      toast({ title: 'Error', description: 'Passwords do not match.', variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    try {
      const user = await signUpWithEmail(signUpEmail, signUpPassword);
      if (user) {
        toast({ title: 'Success', description: 'Account created successfully! Welcome.' });
        router.push('/');
        router.refresh();
      }
    } catch (error: any) {
      toast({ title: 'Error', description: error.message || 'Failed to create account.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center p-4">
       <div className="absolute top-4 left-4">
            <Button variant="link" asChild className="text-primary hover:text-primary/80">
                <Link href="/">← Back to FocusFlow</Link>
            </Button>
        </div>
      <Card className="w-full max-w-md holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-black text-gradient-cyberpunk">Welcome Back</CardTitle>
          <CardDescription>Sign in or create an account to continue your focus journey</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="sign-in" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="sign-in">Sign In</TabsTrigger>
              <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="sign-in" className="pt-4">
              <form onSubmit={handleEmailSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signin-email">Email</Label>
                  <Input id="signin-email" type="email" placeholder="you@example.com" value={signInEmail} onChange={(e) => setSignInEmail(e.target.value)} required disabled={isLoading} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signin-password">Password</Label>
                  <Input id="signin-password" type="password" placeholder="••••••••" value={signInPassword} onChange={(e) => setSignInPassword(e.target.value)} required disabled={isLoading} />
                </div>
                <Button type="submit" className={cn("w-full h-12 text-base font-bold btn-3d-cyber")} disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Sign In
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="sign-up" className="pt-4">
              <form onSubmit={handleEmailSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" type="email" placeholder="you@example.com" value={signUpEmail} onChange={(e) => setSignUpEmail(e.target.value)} required disabled={isLoading}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input id="signup-password" type="password" placeholder="••••••••" value={signUpPassword} onChange={(e) => setSignUpPassword(e.target.value)} required disabled={isLoading}/>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="signup-confirm-password">Confirm Password</Label>
                  <Input id="signup-confirm-password" type="password" placeholder="••••••••" value={signUpConfirmPassword} onChange={(e) => setSignUpConfirmPassword(e.target.value)} required disabled={isLoading}/>
                </div>
                <Button type="submit" className={cn("w-full h-12 text-base font-bold btn-3d-cyber")} disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          <Separator className="my-6" />
          <Button variant="outline" className={cn("w-full h-12 text-base font-bold btn-3d-cyber")} onClick={handleGoogleSignIn} disabled={isGoogleLoading}>
            {isGoogleLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <ChromeIcon className="mr-2 h-4 w-4" />
            )}
            Continue with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
