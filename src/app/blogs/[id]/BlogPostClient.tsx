
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { ArrowLeft, BookOpenText } from 'lucide-react';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import type { BlogPost } from '@/lib/blogData'; 
import { iconMap } from '@/lib/blogData'; 
import { cn } from '@/lib/utils';


interface BlogPostClientProps {
  post: BlogPost;
  allPosts: Omit<BlogPost, 'content'>[];
}

export default function BlogPostClient({ post, allPosts }: BlogPostClientProps) {
  const isMobile = useIsMobile();
  const IconComponent = iconMap[post.iconName]; 
  const stickyHeaderFooterClass = "sticky z-[51] backdrop-blur-sm bg-background-deep-space-end/50";
  const [relatedPosts, setRelatedPosts] = useState<Omit<BlogPost, 'content'>[]>([]);

  useEffect(() => {
      // This shuffling runs only on the client, after hydration, to prevent mismatch
      const shuffled = allPosts
        .filter(p => p.id !== post.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 2);
      setRelatedPosts(shuffled);
  }, [allPosts, post.id]);


  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader 
           className={cn(
            "flex flex-row justify-between items-center p-3 border-b border-primary/20 flex-shrink-0",
            `${stickyHeaderFooterClass} top-0` 
          )}
        >
          <CardTitle asChild className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
            <Link href="/">FocusFlow</Link>
          </CardTitle>
          <AppHeaderContent isMobile={isMobile} />
        </CardHeader>
        
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <article
              className="prose prose-lg max-w-none dark:prose-invert text-foreground leading-relaxed prose-headings:text-gradient-cyberpunk prose-strong:text-primary prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-md prose-img:shadow-md prose-table:border-primary/30 prose-thead:border-b-primary/30 prose-tr:border-b-primary/20"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />
          </div>

          {relatedPosts.length > 0 && (
            <div className="max-w-4xl mx-auto mt-12 pt-8 border-t border-primary/20">
              <h2 className="text-2xl font-bold text-gradient-cyberpunk mb-4 text-center">You Might Also Like</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {relatedPosts.map((relatedPost) => {
                   const RelatedIcon = iconMap[relatedPost.iconName] || BookOpenText;
                  return (
                    <Link key={relatedPost.id} href={`/blogs/${relatedPost.slug}`} passHref legacyBehavior>
                      <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 bg-card/60 backdrop-blur-sm border-primary/20 hover:border-primary/40 flex flex-col h-full">
                        <CardHeader>
                          <div className="flex items-center space-x-3 mb-2">
                            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                              <RelatedIcon className="h-6 w-6 text-primary" />
                            </div>
                            <span className="px-2.5 py-1 bg-accent/10 text-accent text-xs rounded-full group-hover:bg-accent/20 transition-colors">
                              {relatedPost.category}
                            </span>
                          </div>
                          <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors duration-300">
                            {relatedPost.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <CardDescription className="text-sm text-foreground/70 leading-relaxed line-clamp-3">
                            {relatedPost.description}
                          </CardDescription>
                        </CardContent>
                         <CardFooter>
                           <div className="w-full justify-start p-0 h-auto text-primary hover:text-primary group-hover:translate-x-1 transition-transform duration-300 flex items-center text-sm font-semibold">
                            Read Article
                            <ArrowLeft className="ml-2 h-4 w-4 rotate-180 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </CardFooter>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
