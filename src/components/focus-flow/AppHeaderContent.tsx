
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { SettingsIcon, MaximizeIcon, MinimizeIcon, XIcon, LogInIcon, LogOutIcon, ArrowRight, ChevronDown, InfoIcon, Gamepad2Icon, TrophyIcon } from 'lucide-react';
import { HamburgerMenu } from './HamburgerMenu';
import { useAuth } from '@/contexts/AuthContext';
import { signOutUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { useIsMobile } from '@/hooks/use-mobile';

interface AppHeaderContentProps {
  toggleSettings?: () => void;
  toggleAppFullscreen?: () => void;
  isInFullscreen?: boolean;
  showSettingsPanel?: boolean;
  isAppPage?: boolean;
}

export const AppHeaderContent: React.FC<AppHeaderContentProps> = ({
  toggleSettings,
  toggleAppFullscreen,
  isInFullscreen,
  showSettingsPanel,
  isAppPage = false,
}) => {
  const { user } = useAuth();
  const router = useRouter();
  const isMobile = useIsMobile();
  const showInteractiveControls = !!toggleSettings && !!toggleAppFullscreen;
  
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleSignOut = async () => {
    await signOutUser();
    router.push('/');
  };

  const navLinks = [
    { href: "/", label: "Home", iconName: 'HomeIcon' },
    { href: "/blogs", label: "Blogs", iconName: 'BookOpenTextIcon' },
    { href: "/study-material", label: "Study Material", iconName: 'LibraryIcon' },
    { href: "/iit-patna-placement-2026", label: "IIT Patna Placements", iconName: 'InfoIcon' },
  ];

  const moreLinks = [
      { href: "/features", label: "Features", icon: InfoIcon },
      { href: "/games", label: "Games", icon: Gamepad2Icon },
      { href: "/leaderboard", label: "Leaderboard", icon: TrophyIcon },
  ];

  if (!hasMounted) {
    return null;
  }

  if (isMobile) {
    return (
      <HamburgerMenu
        navLinks={navLinks}
        moreLinks={moreLinks}
        showControls={showInteractiveControls}
        toggleSettings={toggleSettings}
        toggleAppFullscreen={toggleAppFullscreen}
        isInFullscreen={isInFullscreen}
        showSettingsPanel={showSettingsPanel}
        isAppPage={isAppPage}
      />
    );
  }

  // Desktop view
  return (
    <div className="flex items-center space-x-2 sm:space-x-3">
      <nav className="hidden md:flex items-center space-x-1">
         {navLinks.map(link => (
          <Button
            key={link.href}
            variant="link"
            asChild
            className="px-2 sm:px-3 py-1.5 text-xs sm:text-sm text-primary/80 hover:text-primary hover:bg-primary/10 rounded-md transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            <Link href={link.href}><span>{link.label}</span></Link>
          </Button>
        ))}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="link" className="px-2 sm:px-3 py-1.5 text-xs sm:text-sm text-primary/80 hover:text-primary hover:bg-primary/10 rounded-md transition-all duration-300 ease-in-out transform hover:scale-105">
              More <ChevronDown className="ml-1 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 bg-card/90 backdrop-blur-lg border-primary/30 shadow-xl text-foreground">
             {moreLinks.map(link => {
                 const Icon = link.icon;
                 return (
                    <DropdownMenuItem key={link.href} asChild className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15">
                        <Link href={link.href} className="flex items-center w-full">
                           <Icon className="mr-2 h-4 w-4 text-accent" />
                           {link.label}
                        </Link>
                    </DropdownMenuItem>
                 )
             })}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
      <div className="flex items-center space-x-1">
        {showInteractiveControls && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleAppFullscreen}
              className="text-primary hover:bg-primary/10 h-8 w-8 sm:h-9 sm:w-9"
              title={isInFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
              aria-label={isInFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            >
              {isInFullscreen ? <MinimizeIcon className="h-4 w-4 sm:h-5 sm:w-5" /> : <MaximizeIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSettings}
              className="text-primary hover:bg-primary/10 h-8 w-8 sm:h-9 sm:w-9"
              title={showSettingsPanel ? "Close Settings" : "Open Settings"}
              aria-label={showSettingsPanel ? "Close Settings" : "Open Settings"}
            >
              {showSettingsPanel ? <XIcon className="h-4 w-4 sm:h-5 sm:w-5" /> : <SettingsIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
            </Button>
          </>
        )}
         {user ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSignOut}
              className="text-primary hover:bg-primary/10 h-8 w-8 sm:h-9 sm:w-9"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOutIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          ) : (
             <Button asChild size="sm" className="btn-light-sweep text-xs sm:text-sm h-8 sm:h-9">
              <Link href={user ? "/app" : "/login"}>
                {isAppPage ? (user ? 'Dashboard' : 'Login') : 'Launch App'}
                {!isAppPage && <ArrowRight className="ml-1 h-3 w-3 sm:h-4 sm:w-4"/>}
              </Link>
            </Button>
          )}
      </div>
      <div className="md:hidden">
         <HamburgerMenu
            navLinks={navLinks}
            moreLinks={moreLinks}
            showControls={showInteractiveControls}
            toggleSettings={toggleSettings}
            toggleAppFullscreen={toggleAppFullscreen}
            isInFullscreen={isInFullscreen}
            showSettingsPanel={showSettingsPanel}
            isAppPage={isAppPage}
          />
      </div>
    </div>
  );
};
