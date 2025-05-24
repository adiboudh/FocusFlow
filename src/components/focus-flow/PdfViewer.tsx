
'use client';

import type React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileTextIcon, MaximizeIcon, MinimizeIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
// import { cn } from '@/lib/utils'; // cn is not used in this version

interface PdfViewerProps {
  // key prop will be used for resetting by changing it
}

export function PdfViewer(props: PdfViewerProps): React.JSX.Element {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [isPdfItselfFullscreen, setIsPdfItselfFullscreen] = useState(false);

  // Effect to clear PDF URL and file input when the component's key changes (external reset)
  useEffect(() => {
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
    }
    setPdfUrl(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setIsPdfItselfFullscreen(false); // Reset PDF fullscreen state on external reset
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]); // Rely on key change

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        if (pdfUrl) {
          URL.revokeObjectURL(pdfUrl); // Clean up previous object URL before setting new one
        }
        const objectUrl = URL.createObjectURL(file);
        setPdfUrl(objectUrl);
        setFileError(null);
        toast({
          title: 'PDF Loaded',
          description: `${file.name} is ready to view.`,
        });
      } else {
        if (pdfUrl) {
          URL.revokeObjectURL(pdfUrl);
          setPdfUrl(null);
        }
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
        if (pdfUrl) {
          URL.revokeObjectURL(pdfUrl);
          setPdfUrl(null);
        }
    }
  };

  // Cleanup object URL on component unmount or when pdfUrl changes before a new one is set.
  useEffect(() => {
    const currentPdfUrlForCleanup = pdfUrl;
    return () => {
      if (currentPdfUrlForCleanup && currentPdfUrlForCleanup.startsWith('blob:')) {
        URL.revokeObjectURL(currentPdfUrlForCleanup);
      }
    };
  }, [pdfUrl]);

  const togglePdfItselfFullscreen = () => {
    setIsPdfItselfFullscreen(!isPdfItselfFullscreen);
  };

  // Render the normal card view if not in PDF fullscreen
  if (!isPdfItselfFullscreen) {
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

  // Render the PDF-specific fullscreen overlay if isPdfItselfFullscreen is true
  // This part is only rendered if a PDF is loaded.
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
            className="absolute top-0 left-0 w-full h-full block border-0"
          >
            <p>Your browser does not support embedded PDFs. You can download the PDF <a href={pdfUrl} download>here</a>.</p>
          </iframe>
        </div>
      </div>
    );
  }
  
  // Fallback: If isPdfItselfFullscreen is true but no pdfUrl (e.g., user clears file while in this state, though unlikely with current flow)
  // Or if something unexpected happens. This ensures the component always returns something.
  if (isPdfItselfFullscreen && !pdfUrl) {
    return (
         <div className="fixed inset-0 z-[60] bg-background flex flex-col items-center justify-center p-2 shadow-2xl">
            <Button variant="outline" onClick={togglePdfItselfFullscreen} className="mb-4">
              Close Viewer
            </Button>
            <p className="text-muted-foreground text-center">No PDF loaded to display.</p>
        </div>
    );
  }

  return null; // Should not be reached if logic is correct
}
