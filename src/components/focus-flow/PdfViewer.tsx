
'use client';

import type React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FileTextIcon, MaximizeIcon, MinimizeIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface PdfViewerProps {
  // key prop will be used for resetting by changing it
}

export function PdfViewer(props: PdfViewerProps): React.JSX.Element {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [isPdfFullscreen, setIsPdfFullscreen] = useState(false);

  // Effect to clear PDF URL and file input when the component's key changes (external reset)
  useEffect(() => {
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl(null);
    }
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setIsPdfFullscreen(false); // Reset PDF fullscreen state on external reset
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

  const togglePdfFullscreen = () => {
    setIsPdfFullscreen(!isPdfFullscreen);
  };

  return (
    <div className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm p-6 pt-3 space-y-3",
      isPdfFullscreen && "fixed inset-0 z-[60] bg-background flex flex-col" // Fullscreen styles for the entire PDF viewer component
    )}>
      <div className={cn(
          "flex flex-row items-center justify-between pb-2",
          isPdfFullscreen && "flex-shrink-0" // Ensure header doesn't shrink in fullscreen flex
        )}>
        <h3 className={cn(
          "flex items-center text-xl font-semibold leading-none tracking-tight text-primary",
          isPdfFullscreen && "hidden" // Hide title in PDF fullscreen
        )}>
          <FileTextIcon className="mr-2 h-5 w-5" />
          View PDF
        </h3>
        {pdfUrl && (
          <Button variant="ghost" size="icon" onClick={togglePdfFullscreen} className={cn(isPdfFullscreen && "ml-auto")}>
            {isPdfFullscreen ? <MinimizeIcon className="h-5 w-5" /> : <MaximizeIcon className="h-5 w-5" />}
            <span className="sr-only">{isPdfFullscreen ? 'Exit PDF fullscreen' : 'Enter PDF fullscreen'}</span>
          </Button>
        )}
      </div>
      
      <Input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className={cn("text-sm", isPdfFullscreen && "hidden")} // Hide input in PDF fullscreen
        aria-label="Upload PDF file"
      />
      {fileError && !isPdfFullscreen && <p className="text-sm text-destructive">{fileError}</p>}
      
      {/* Container for the iframe */}
      <div className={cn(
        "mt-2 border rounded-md bg-muted w-full h-[70vh] relative",
        isPdfFullscreen && "flex-grow mt-0 border-none rounded-none" // Styles for iframe container in PDF fullscreen
      )}> 
        {pdfUrl ? (
          <iframe
            key={pdfUrl} // Force re-render on URL change
            src={pdfUrl}
            title="PDF Viewer"
            type="application/pdf" // Explicitly set type
            className="w-full h-full block border-0" 
          >
            <p>Your browser does not support embedded PDFs. You can download the PDF <a href={pdfUrl} download>here</a>.</p>
          </iframe>
        ) : (
          <div className={cn(
            "flex items-center justify-center h-full bg-muted/50 p-4",
            isPdfFullscreen && "hidden" // Hide placeholder in PDF fullscreen if no PDF is loaded (though button won't show then)
          )}>
            <p className="text-muted-foreground text-center">Upload a PDF to view. Its content will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
