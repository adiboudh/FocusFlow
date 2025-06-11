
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

        {/* Section for Post Title, Meta - below the main app header */}
        <div className="p-3 sm:p-4 border-b border-primary/20 sticky top-[calc(var(--header-height,60px)+1px)] z-10 bg-card/80 backdrop-blur-md">
            {/* The above calc needs --header-height to be set or estimated. For p-3 header, it's roughly 40px+ borders. Let's use a fixed pixel value for now or rely on actual height if possible.
            Given p-3 for header, total height ~ 2.25rem (36px) + border. Say 40-45px.
            Let's adjust this sticky top position. Default height for header elements are typically around 60-70px.
            The CardHeader has p-3 (0.75rem). Text is text-2xl/3xl. Icons are h-5/w-5.
            A p-3 header is likely around 40-50px tall. So sticky top value might be top-[45px] or top-[50px]
             Let's use a more robust fixed value for now. The AppHeaderContent has icons h-5 w-5 (20px), CardTitle is 3xl. Total header height ~50px.
            */}
            <style jsx>{`
              :root { /* Or a more specific parent if needed */
                --actual-header-height: 50px; /* Estimate based on p-3 and content */
              }
            `}</style>
             <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 sm:space-x-3 flex-grow min-w-0">
                <Button 
                    asChild
                    variant="ghost" 
                    size="icon" 
                    className="text-primary hover:bg-primary/10 flex-shrink-0 h-8 w-8 sm:h-9 sm:w-9"
                    aria-label="Back to Blogs"
                >
                    <Link href="/blogs"><ArrowLeft className="h-4 w-4 sm:h-5 sm:h-5" /></Link>
                </Button>
                <div className="flex-grow min-w-0">
                    <h1 className="text-lg sm:text-xl font-black tracking-wider text-gradient-cyberpunk truncate" title={post.title}>
                    {post.title}
                    </h1>
                    <div className="flex items-center space-x-2 sm:space-x-4 mt-1">
                    {IconComponent && ( 
                        <div className="p-1 bg-primary/10 rounded-lg">
                        <IconComponent className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                        </div>
                    )}
                    <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-primary/20 text-primary text-xs rounded-full">
                        {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {post.readTime}
                    </span>
                    </div>
                </div>
                </div>
            </div>
        </div>


        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto">
          <article
            className="prose prose-lg max-w-none dark:prose-invert text-foreground leading-relaxed prose-headings:text-gradient-cyberpunk prose-strong:text-primary prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-md prose-img:shadow-md"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
        </CardContent>
        <CardFooter 
          className={cn(
            "border-t border-primary/20 pt-4 flex justify-center flex-shrink-0",
             // Apply sticky class to CardFooter
            `${stickyHeaderFooterClass} bottom-0`
          )}
        >
          <Button 
            asChild
            variant="outline" 
            className="btn-neural-reset border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            <Link href="/blogs">
              <ArrowLeft className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              Back to All Blogs
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
