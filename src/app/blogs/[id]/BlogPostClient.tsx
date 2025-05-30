
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import type { BlogPost } from '@/lib/blogData'; // iconMap is not needed here if we pass iconName
import { iconMap } from '@/lib/blogData'; // iconMap for rendering

interface BlogPostClientProps {
  post: BlogPost;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
  const IconComponent = iconMap[post.iconName]; // Look up icon component using the name

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader className="border-b border-primary/20 pb-3 sm:pb-4 p-3 sm:p-4 sticky top-0 z-10 bg-card/80 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3 flex-grow min-w-0">
              <Button 
                asChild
                variant="ghost" 
                size="icon" 
                className="text-primary hover:bg-primary/10 flex-shrink-0"
                aria-label="Back to Blogs"
              >
                <Link href="/blogs"><ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6" /></Link>
              </Button>
              <div className="flex-grow min-w-0">
                <h1 className="text-xl sm:text-2xl font-black tracking-wider text-gradient-cyberpunk truncate" title={post.title}>
                  {post.title}
                </h1>
                <div className="flex items-center space-x-2 sm:space-x-4 mt-1 sm:mt-2">
                  {IconComponent && ( // Render icon if it exists
                    <div className="p-1.5 bg-primary/10 rounded-lg">
                       <IconComponent className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-primary/20 text-primary text-xs rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {post.readTime}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto">
          <article
            className="prose prose-lg max-w-none dark:prose-invert text-foreground leading-relaxed prose-headings:text-gradient-cyberpunk prose-strong:text-primary prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-md prose-img:shadow-md"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
        </CardContent>
        <CardFooter className="border-t border-primary/20 pt-4 flex justify-center flex-shrink-0 sticky bottom-0 bg-card/80 backdrop-blur-md">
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
