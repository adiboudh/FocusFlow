'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent'; // Import the new header
import { useIsMobile } from '@/hooks/use-mobile'; // Import useIsMobile
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import type { BlogPost } from '@/lib/blogData'; 
import { iconMap } from '@/lib/blogData'; 
import { cn } from '@/lib/utils';


interface BlogPostClientProps {
  post: BlogPost;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
  const isMobile = useIsMobile();
  const IconComponent = iconMap[post.iconName]; 
  const stickyHeaderFooterClass = "sticky z-[51] backdrop-blur-sm bg-background-deep-space-end/50";


  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader 
           className={cn(
            "flex flex-row justify-between items-center p-3 border-b border-primary/20 flex-shrink-0",
             // Apply sticky class to CardHeader itself, not the AppHeaderContent directly for BlogPostClient
            `${stickyHeaderFooterClass} top-0` 
          )}
        >
          <CardTitle asChild className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
            <Link href="/">FocusFlow</Link>
          </CardTitle>
          <AppHeaderContent isMobile={isMobile} />
        </CardHeader>
        
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto">
          <article
            className="prose prose-lg max-w-none dark:prose-invert text-foreground leading-relaxed prose-headings:text-gradient-cyberpunk prose-strong:text-primary prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-md prose-img:shadow-md prose-table:border-primary/30 prose-thead:border-b-primary/30 prose-tr:border-b-primary/20"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
        </CardContent>
      </Card>
    </div>
  );
}
