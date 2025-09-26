
'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, LayoutList, BookOpen, Menu, X, BrainCircuit, TrophyIcon, MoreHorizontal, Palette, Cog, Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { signOutUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ThemeSelector } from '../settings/ThemeSelector';


const navItems = [
  { key: "Home", label: "Home", Icon: Home, href: "/" },
  // { key: "Blogs", label: "Blogs", Icon: BookOpen, href: "/blogs" },
  { key: "Study Material", label: "Study Material", Icon: LayoutList, href: "/study-material" },
  { key: "Games", label: "Mind Arena", Icon: BrainCircuit, href: "/games" },
  { key: "Leaderboard", label: "Leaderboard", Icon: TrophyIcon, href: "/leaderboard" },
  { key: "Chat Groups", label: "Chat", Icon: Users, href: "/chat-groups" },
  // { key: "IIT Patna Placements", label: "IIT Patna", Icon: LayoutList, href: "/iit-patna-placement-2026" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOutUser();
    router.push('/');
  };
  
  const getActiveKey = () => {
    if (pathname === '/') return 'Home';
    if (pathname.startsWith('/blogs')) return 'Blogs';
    if (pathname.startsWith('/study-material')) return 'Study Material';
    if (pathname.startsWith('/games')) return 'Games';
    if (pathname.startsWith('/leaderboard')) return 'Leaderboard';
    if (pathname.startsWith('/chat-groups')) return 'Chat Groups';
    if (pathname.startsWith('/iit-patna-placement-2026')) return 'IIT Patna Placements';
    if (pathname.startsWith('/features')) return 'Features';
    return '';
  };

  const active = getActiveKey();

  return (
    <header className="w-full bg-card/80 backdrop-blur-sm border-b border-primary/20 sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3 no-underline">
              <div className="w-10 h-10 rounded-md flex items-center justify-center bg-gradient-to-br from-primary via-accent to-primary/50 shadow-[0_6px_30px_rgba(var(--primary),0.18)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 12H20M12 4V20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 8L8 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 8L16 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="leading-none">
                <span className="text-xl font-extrabold text-gradient-cyberpunk" style={{ textShadow: '0 2px 14px rgba(var(--primary),0.18)' }}>
                  FocusFlow
                </span>
                <div className="text-[10px] text-muted-foreground -mt-1">learn • focus • achieve</div>
              </div>
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex md:items-center md:space-x-1 lg:space-x-4">
            {navItems.map((it) => {
              const isActive = it.key === active;
              return (
                <Link key={it.key} href={it.href} className="relative flex items-center gap-2 py-2 px-3 no-underline text-foreground hover:text-primary transition-colors rounded-md hover:bg-primary/10">
                  <it.Icon size={16} className="opacity-80" />
                  <span className={`font-medium tracking-wide text-sm ${isActive ? 'text-primary' : 'text-foreground/80'}`}>{it.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="active-underline"
                      className="absolute left-0 right-0 -bottom-4 h-0.5 rounded-t-full bg-primary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </Link>
              );
            })}
             {/* More Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative flex items-center gap-2 py-2 px-3 no-underline text-foreground hover:text-primary transition-colors rounded-md hover:bg-primary/10">
                   <MoreHorizontal size={16} className="opacity-80" />
                  <span className={`font-medium tracking-wide text-sm ${active === 'Features' ? 'text-primary' : 'text-foreground/80'}`}>More</span>
                   {active === 'Features' && (
                    <motion.span
                      layoutId="active-underline"
                      className="absolute left-0 right-0 -bottom-4 h-0.5 rounded-t-full bg-primary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Extra Resources</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/features">
                    <Cog className="mr-2 h-4 w-4" />
                    <span>Features</span>
                  </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild>
                  <Link href="/blogs">
                    <BookOpen className="mr-2 h-4 w-4" />
                    <span>Blogs</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                 <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                 <div className="p-2">
                    <ThemeSelector />
                 </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
          

          {/* Right area + mobile menu button */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <Button variant="outline" size="sm" onClick={handleSignOut}>Sign Out</Button>
              ) : (
                <Button asChild size="sm" className="btn-light-sweep">
                    <Link href="/login">Sign In / Sign Up</Link>
                </Button>
              )}
            </div>

            <button
              onClick={() => setOpen((s) => !s)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md focus:outline-none text-foreground"
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-primary/20 bg-card/95 backdrop-blur-sm"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {[...navItems, {key: "Features", label: "Features", Icon: Cog, href: "/features"}].map((it) => (
                <Link key={it.key} href={it.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 py-2 px-2 rounded-md text-foreground ${it.key === active ? 'bg-primary/10 text-primary' : 'hover:bg-primary/10'}`}>
                  <it.Icon size={18} />
                  <span className="font-medium">{it.label}</span>
                </Link>
              ))}
               <DropdownMenuSeparator />
                <div className="p-2">
                  <ThemeSelector />
                </div>
              <div className="pt-4">
                 {user ? (
                    <Button variant="outline" className="w-full" onClick={handleSignOut}>Sign Out</Button>
                  ) : (
                    <Button asChild className="w-full btn-light-sweep">
                        <Link href="/login">Sign In / Sign Up</Link>
                    </Button>
                  )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
