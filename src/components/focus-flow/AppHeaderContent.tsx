
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SettingsIcon, MaximizeIcon, MinimizeIcon, XIcon } from 'lucide-react';
import { HamburgerMenu } from './HamburgerMenu';

interface AppHeaderContentProps {
  isMobile: boolean;
  toggleSettings?: () => void;
  toggleAppFullscreen?: () => void;
  isInFullscreen?: boolean;
  showSettingsPanel?: boolean; 
}

export const AppHeaderContent: React.FC<AppHeaderContentProps> = ({
  isMobile,
  toggleSettings,
  toggleAppFullscreen,
  isInFullscreen,
  showSettingsPanel,
}) => {
  const showInteractiveControls = !!toggleSettings && !!toggleAppFullscreen;

  const navLinks = [
    { href: "/features", label: "Features", iconName: 'InfoIcon' },
    { href: "/blogs", label: "Blogs", iconName: 'BookOpenTextIcon' },
    { href: "/study-material", label: "Study Material", iconName: 'LibraryIcon' },
    { href: "/games", label: "Games", iconName: 'Gamepad2Icon' },
    { href: "/visualizations", label: "Visualizations", iconName: 'ViewIcon' },
  ];

  if (isMobile) {
    return (
      <HamburgerMenu
        navLinks={navLinks}
        showControls={showInteractiveControls}
        toggleSettings={toggleSettings}
        toggleAppFullscreen={toggleAppFullscreen}
        isInFullscreen={isInFullscreen}
        showSettingsPanel={showSettingsPanel}
      />
    );
  }

  // Desktop view
  return (
    <div className="flex items-center space-x-2 sm:space-x-3">
      <nav className="flex items-center space-x-1">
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
      </nav>
      {showInteractiveControls && (
        <div className="flex items-center space-x-1">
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
        </div>
      )}
    </div>
  );
};
