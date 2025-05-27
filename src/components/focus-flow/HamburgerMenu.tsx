
'use client';

import type React from 'react';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MenuIcon, HomeIcon, InfoIcon, SettingsIcon, MaximizeIcon, MinimizeIcon, BookOpenTextIcon, LibraryIcon, XIcon } from "lucide-react";

interface HamburgerMenuProps {
  toggleSettings: () => void;
  toggleAppFullscreen: () => void;
  isInFullscreen: boolean;
  showSettings: boolean; // New prop to indicate if settings are open
}

export function HamburgerMenu({ toggleSettings, toggleAppFullscreen, isInFullscreen, showSettings }: HamburgerMenuProps): React.JSX.Element {
  if (showSettings) {
    return (
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={toggleSettings} 
        className="text-primary hover:bg-primary/10 active:bg-primary/20"
        aria-label="Close settings"
      >
        <XIcon className="h-7 w-7" />
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 active:bg-primary/20" aria-label="Open menu">
          <MenuIcon className="h-7 w-7" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-card/90 backdrop-blur-lg border-primary/30 shadow-xl text-foreground">
        <DropdownMenuLabel className="text-primary font-semibold">Navigation</DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-primary/20" />
        <DropdownMenuItem asChild className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15">
          <Link href="/" className="flex items-center w-full">
            <HomeIcon className="mr-2 h-4 w-4 text-accent" />
            FocusFlow Home
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15">
          <Link href="/features" className="flex items-center w-full">
            <InfoIcon className="mr-2 h-4 w-4 text-accent" />
            App Features
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15">
          <Link href="/blogs" className="flex items-center w-full">
            <BookOpenTextIcon className="mr-2 h-4 w-4 text-accent" />
            Blogs
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer hover:!bg-primary/10 focus:!bg-primary/15">
          <Link href="/study-material" className="flex items-center w-full">
            <LibraryIcon className="mr-2 h-4 w-4 text-accent" />
            Study Material
          </Link>
        </DropdownMenuItem>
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
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
