
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { ArrowLeft, BookCopy, CheckSquare, ExternalLink, LibraryIcon, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import type { StudyMaterial } from '@/lib/studyMaterialsData'; 
import { studyMaterialIconMap } from '@/lib/studyMaterialsData';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface StudyMaterialDetailClientProps {
  material: StudyMaterial;
}

export default function StudyMaterialDetailClient({ material }: StudyMaterialDetailClientProps) {
  const isMobile = useIsMobile();
  const IconComponent = studyMaterialIconMap[material.iconName] || LibraryIcon; 
  const stickyHeaderFooterClass = "sticky z-[51] backdrop-blur-sm bg-background-deep-space-end/50";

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
          <header className="mb-6">
            <div className="flex items-center space-x-4 mb-3">
               <div className="p-3 bg-primary/10 rounded-lg">
                <IconComponent className="h-8 w-8 text-primary" />
              </div>
              <div>
                <Link href="/study-material" className="text-sm text-primary hover:underline flex items-center mb-1">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back to Study Hub
                </Link>
                <h1 className="text-3xl font-black tracking-wider text-gradient-cyberpunk">{material.title}</h1>
              </div>
            </div>
            <CardDescription className="text-base text-foreground/80 mt-2">{material.description}</CardDescription>
          </header>

          <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                <div className="flex items-center">
                  <BookCopy className="mr-3 h-5 w-5" /> Detailed Syllabus
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 bg-card/50 rounded-md mt-2">
                 <article
                  className="prose max-w-none dark:prose-invert text-foreground/90 prose-headings:text-primary prose-strong:text-primary prose-a:text-primary hover:prose-a:text-primary/80"
                  dangerouslySetInnerHTML={{ __html: material.syllabus }} 
                />
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                <div className="flex items-center">
                  <CheckSquare className="mr-3 h-5 w-5" /> Eligibility & Requirements
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 bg-card/50 rounded-md mt-2">
                 <article
                  className="prose max-w-none dark:prose-invert text-foreground/90 prose-headings:text-primary prose-strong:text-primary prose-a:text-primary hover:prose-a:text-primary/80"
                  dangerouslySetInnerHTML={{ __html: material.requirements }} 
                />
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3">
               <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                <div className="flex items-center">
                  <LinkIcon className="mr-3 h-5 w-5" /> External Resources & Links
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-2 sm:p-4 bg-card/50 rounded-md mt-2">
                <div className="space-y-3">
                  {material.resources.map(resource => (
                    <a href={resource.url} key={resource.name} target="_blank" rel="noopener noreferrer" className="block p-3 rounded-lg border border-primary/20 hover:bg-primary/10 transition-colors group">
                       <div className="flex items-center justify-between">
                         <h4 className="font-semibold text-primary group-hover:text-accent">{resource.name}</h4>
                         <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
                       </div>
                       <p className="text-sm text-foreground/80 mt-1">{resource.description}</p>
                    </a>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

        </CardContent>
      </Card>
    </div>
  );
}
