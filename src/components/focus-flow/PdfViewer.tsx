
'use client';

import type React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileTextIcon, MaximizeIcon, MinimizeIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

interface PdfViewerProps {
  // key prop will be used for resetting by changing it (passed from parent as key={resetSignal})
}

export function PdfViewer(props: PdfViewerProps): React.JSX.Element {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isPdfItselfFullscreen, setIsPdfItselfFullscreen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Effect to clear file input when the component mounts (e.g., due to key change)
  useEffect(() => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    // pdfUrl and fileError state will be naturally reset because a new
    // component instance is created when the key prop changes.
    // Initial cleanup of pdfUrl from a *previous* instance is handled by the effect below.
  }, []); // Empty dependency array: runs once on mount

  // Effect to revoke object URL when pdfUrl changes or component unmounts
  useEffect(() => {
    const currentUrl = pdfUrl; // Capture url for cleanup
    return () => {
      if (currentUrl && currentUrl.startsWith('blob:')) {
        URL.revokeObjectURL(currentUrl);
      }
    };
  }, [pdfUrl]); // Runs when pdfUrl changes, and on unmount of this instance

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        // If there's an old pdfUrl, the useEffect above will handle its cleanup
        // when setPdfUrl causes it to re-run.
        const objectUrl = URL.createObjectURL(file);
        setPdfUrl(objectUrl); // This will trigger the useEffect above to clean up the *previous* pdfUrl
        setFileError(null);
        toast({
          title: 'PDF Loaded',
          description: `${file.name} is ready to view.`,
        });
      } else {
        // If there's an old pdfUrl, setPdfUrl(null) will trigger its cleanup
        setPdfUrl(null);
        const errorMsg = "Invalid file type. Please select a PDF.";
        setFileError(errorMsg);
        toast({
          title: 'Invalid File',
          description: errorMsg,
          variant: 'destructive',
        });
        if (event.target) {
           event.target.value = "";
        }
      }
    } else {
      // No file selected, or selection cancelled
      setPdfUrl(null); // Triggers cleanup of any existing pdfUrl
    }
  };

  const togglePdfItselfFullscreen = () => {
    setIsPdfItselfFullscreen(!isPdfItselfFullscreen);
  };

  if (isPdfItselfFullscreen && pdfUrl) {
    return (
      <div className="fixed inset-0 z-[60] bg-background flex flex-col p-2 shadow-2xl">
        <div className="flex-shrink-0 text-right mb-2">
          <Button variant="ghost" size="icon" onClick={togglePdfItselfFullscreen} aria-label="Exit PDF Fullscreen">
            <MinimizeIcon className="h-6 w-6" />
          </Button>
        </div>
        <div className="flex-grow relative min-h-0"> {/* Ensure this div can properly size its absolute child */}
          <iframe
            key={pdfUrl + "-fullscreen"} // Unique key for fullscreen mode
            src={pdfUrl}
            title="PDF Viewer Fullscreen"
            type="application/pdf"
            loading="lazy"
            className="absolute top-0 left-0 w-full h-full block border-0"
          >
            <p>Your browser does not support embedded PDFs. You can download the PDF <a href={pdfUrl} download>here</a>.</p>
          </iframe>
        </div>
      </div>
    );
  }

  // Normal view
  return (
    <Card className="shadow-md rounded-lg flex flex-col">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="flex items-center text-xl font-medium text-primary">
          <FileTextIcon className="mr-2 h-5 w-5" />
          View PDF
        </CardTitle>
        {pdfUrl && (
          <Button variant="ghost" size="icon" onClick={togglePdfItselfFullscreen} aria-label="Enter PDF Fullscreen">
            <MaximizeIcon className="h-5 w-5" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <Input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="text-sm flex-shrink-0"
          aria-label="Upload PDF file"
        />
        {fileError && <p className="text-sm text-destructive flex-shrink-0">{fileError}</p>}
        
        {/* Explicitly sized container for the iframe in normal view */}
        <div className="mt-2 border rounded-md bg-muted w-full h-[500px]"> 
          {pdfUrl ? (
            <iframe
              key={pdfUrl + "-normal"} // Unique key for normal mode
              src={pdfUrl}
              title="PDF Viewer"
              type="application/pdf"
              loading="lazy"
              className="w-full h-full block border-0" // Iframe fills its fixed-height parent
            >
              <p>Your browser does not support embedded PDFs. You can download the PDF <a href={pdfUrl} download>here</a>.</p>
            </iframe>
          ) : (
            <div className="flex items-center justify-center h-full bg-muted/50 p-4">
              <p className="text-muted-foreground text-center">Upload a PDF to view. Its content will appear here.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
