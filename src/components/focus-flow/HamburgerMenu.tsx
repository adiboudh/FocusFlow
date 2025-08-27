
'use client';

import React from 'react';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MenuIcon, HomeIcon, InfoIcon, SettingsIcon, MaximizeIcon, MinimizeIcon, BookOpenTextIcon, LibraryIcon, XIcon, Gamepad2Icon, ViewIcon, LogInIcon, LogOutIcon, TrophyIcon, ArrowRight, type LucideIcon, MoreHorizontal } from "lucide-react";
import { useAuth } from '@/contexts/AuthContext';
import { signOutUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';

interface NavLinkItem {
  href: string;
  label: string;
  iconName: keyof typeof HamburgerIconMap;
}

interface MoreLinkItem {
    href: string;
    label: string;
    icon: LucideIcon;
}

const HamburgerIconMap: { [key: string]: LucideIcon } = {
  HomeIcon,
  InfoIcon,
  BookOpenTextIcon,
  LibraryIcon,
  Gamepad2Icon,
  ViewIcon,
  TrophyIcon,
};

interface HamburgerMenuProps {
  navLinks: NavLinkItem[];
  moreLinks: MoreLinkItem[];
  showControls: boolean;
  toggleSettings?: () => void;
  toggleAppFullscreen?: () => void;
  isInFullscreen?: boolean;
  showSettingsPanel?: boolean;
  isAppPage?: boolean;
}

export function HamburgerMenu({
  navLinks,
  moreLinks,
  showControls,
  toggleSettings,
  toggleAppFullscreen,
  isInFullscreen,
  showSettingsPanel,
  isAppPage = false,
}: HamburgerMenuProps): React.JSX.Element {
  const { user } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOutUser();
    router.push('/');
  };

  if (showSettingsPanel && showControls) {
    return (
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={toggleSettings} 
        className="text-primary hover:bg-primary/10 active:bg-primary/20 h-9 w-9"
        aria-label="Close settings"
      >
        <XIcon className="h-5 w-5" />
      </Button>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <Button asChild size="sm" className="btn-light-sweep text-xs">
        <Link href={user ? "/app" : "/login"}>
          {isAppPage ? (user ? 'Dashboard' : 'Login') : 'Launch App'}
          {!isAppPage && <ArrowRight className="ml-1 h-3 w-3"/>}
        </Link>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 active:bg-primary/20 h-9 w-9" aria-label="Open menu">
            <MenuIcon className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 bg-card/90 backdrop-blur-lg border-primary/30 shadow-xl text-foreground">
          <DropdownMenuLabel className="text-primary font-semibold">Navigation</DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-primary/20" />
          {navLinks.map(link => {
            const IconComponent = HamburgerIconMap[link.iconName] || InfoIcon;
            return (
              <DropdownMenuItem key={link.href} asChild className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15">
                <Link href={link.href} className="flex items-center w-full">
                  <IconComponent className="mr-2 h-4 w-4 text-accent" />
                  {link.label}
                </Link>
              </DropdownMenuItem>
            );
          })}

          <DropdownMenuSub>
            <DropdownMenuSubTrigger className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15">
                <MoreHorizontal className="mr-2 h-4 w-4 text-accent" />
                <span>More</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
                <DropdownMenuSubContent className="bg-card/90 backdrop-blur-lg border-primary/30 text-foreground">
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
                </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          
          {showControls && toggleSettings && toggleAppFullscreen && (
            <>
              <DropdownMenuSeparator className="bg-primary/20" />
              <DropdownMenuLabel className="text-primary font-semibold">Controls</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-primary/20" />
              <DropdownMenuItem onClick={toggleSettings} className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15 flex items-center">
                <SettingsIcon className="mr-2 h-4 w-4 text-accent" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={toggleAppFullscreen} className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15 flex items-center">
                {isInFullscreen ? <MinimizeIcon className="mr-2 h-4 w-4 text-accent" /> : <MaximizeIcon className="mr-2 h-4 w-4 text-accent" />}
                {isInFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
              </DropdownMenuItem>
            </>
          )}
          <DropdownMenuSeparator className="bg-primary/20" />
          {user ? (
            <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15 flex items-center">
              <LogOutIcon className="mr-2 h-4 w-4 text-accent" />
              Sign Out
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem asChild className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15">
              <Link href="/login" className="flex items-center w-full">
                <LogInIcon className="mr-2 h-4 w-4 text-accent" />
                Login
              </Link>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
