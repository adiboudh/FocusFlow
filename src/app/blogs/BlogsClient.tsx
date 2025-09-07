
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/layout/Navbar'; 
import { ArrowLeft, BookOpenText, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import { blogPosts, type BlogPost, iconMap } from '@/lib/blogData';
import Footer from '@/components/layout/Footer';
import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


const POSTS_PER_PAGE = 10;

export default function BlogsClient() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('latest');

  const filteredAndSortedPosts = useMemo(() => {
    let filtered = blogPosts.filter(post => 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortOrder === 'latest') {
      filtered.sort((a, b) => b.id - a.id);
    } else {
      filtered.sort((a, b) => a.id - b.id);
    }

    return filtered;
  }, [searchQuery, sortOrder]);

  const totalPages = Math.ceil(filteredAndSortedPosts.length / POSTS_PER_PAGE);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const currentPosts = filteredAndSortedPosts.slice(startIndex, endIndex);

  const goToNextPage = () => {
    setCurrentPage((page) => Math.min(page + 1, totalPages));
  };

  const goToPreviousPage = () => {
    setCurrentPage((page) => Math.max(page - 1, 1));
  };
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
      setCurrentPage(1); // Reset to first page on new search
  }
  
  const handleSortChange = (value: string) => {
      setSortOrder(value);
      setCurrentPage(1); // Reset to first page on sort change
  }


  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
                <BookOpenText className="mr-3 h-8 w-8" />
                FocusFlow Blogs
            </h1>
            <p className="text-foreground/80 pt-1 text-sm sm:text-base">
              Master your productivity with expert insights and proven study strategies.
            </p>
          </div>

          <div className="mb-6 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search blogs..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="pl-10"
              />
            </div>
             <Select value={sortOrder} onValueChange={handleSortChange}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Sort by: Latest</SelectItem>
                <SelectItem value="oldest">Sort by: Oldest</SelectItem>
              </SelectContent>
            </Select>
          </div>


          {currentPosts.length > 0 ? (
            <div className="grid gap-4 sm:gap-6 md:grid-cols-1 lg:grid-cols-2">
              {currentPosts.map((post) => {
                const IconComponent = iconMap[post.iconName] || BookOpenText; 
                return (
                  <Link key={post.id} href={`/blogs/${post.slug}`} passHref legacyBehavior>
                    <Card
                      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 bg-card/60 backdrop-blur-sm border-primary/20 hover:border-primary/40 flex flex-col"
                    >
                      <CardHeader className="pb-3 sm:pb-4">
                        <div className="flex items-start justify-between mb-2 sm:mb-3">
                          <div className="flex items-center space-x-2 sm:space-x-3">
                            <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                              <IconComponent className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                            </div>
                            <span className="px-2 sm:px-2.5 py-1 bg-accent/10 text-accent text-xs rounded-full group-hover:bg-accent/20 transition-colors">
                              {post.category}
                            </span>
                          </div>
                          <span className="text-xs sm:text-sm text-muted-foreground pt-1">
                            {post.readTime}
                          </span>
                        </div>
                        <CardTitle className="text-lg sm:text-xl font-bold group-hover:text-primary transition-colors duration-300">
                          {post.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0 pb-3 sm:pb-4 flex-grow flex flex-col justify-between">
                        <CardDescription className="text-sm text-foreground/70 leading-relaxed line-clamp-3">
                          {post.description}
                        </CardDescription>
                         <div
                          className="mt-4 w-full justify-start p-0 h-auto text-primary hover:text-primary group-hover:translate-x-1 transition-transform duration-300 flex items-center text-sm font-semibold"
                        >
                          Read Article
                          <ArrowLeft className="ml-1.5 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4 rotate-180 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
           ) : (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-lg font-semibold">No posts found</p>
              <p>Try adjusting your search query or filters.</p>
            </div>
          )}
          
           {totalPages > 1 && (
            <div className="flex justify-center items-center mt-8 space-x-4">
              <Button onClick={goToPreviousPage} disabled={currentPage === 1} variant="outline">
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              <span className="text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button onClick={goToNextPage} disabled={currentPage === totalPages} variant="outline">
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </div>
  );
}
