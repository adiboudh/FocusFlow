
'use client';

import type React from 'react';
import { Input } from '@/components/ui/input';
import { FileTextIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

interface PdfViewerProps {
  // The key prop from the parent (FocusFlowApp.tsx, e.g., key={`pdf-${resetSignal}`)
  // will cause this component to unmount and remount when it changes,
  // effectively resetting its state.
}

export function PdfViewer(props: PdfViewerProps): React.JSX.Element {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Effect to clear the file input when the component mounts (e.g., after a key change/reset)
  useEffect(() => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    // Since pdfUrl is initialized to null, no need to explicitly set it to null here on mount.
    // The unmount of the previous instance (due to key change) would have cleaned up its pdfUrl.
  }, []); // Empty dependency array: runs once on mount

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        // If there's an existing PDF URL, the cleanup effect for the old pdfUrl state
        // (which runs when pdfUrl changes) will handle revoking it.
        const objectUrl = URL.createObjectURL(file);
        setPdfUrl(objectUrl);
        setFileError(null);
        toast({
          title: 'PDF Loaded',
          description: `${file.name} is ready to view.`,
        });
      } else {
        if (pdfUrl) { // If an invalid file is chosen after a valid one
          setPdfUrl(null); // This will trigger the cleanup for the old valid pdfUrl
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
    } else { // No file selected (e.g., user cancelled dialog)
      if (pdfUrl) {
        setPdfUrl(null); // This will trigger cleanup for the previously loaded PDF
      }
    }
  };

  // Cleanup effect for pdfUrl:
  // Runs when pdfUrl state changes OR when the component unmounts.
  useEffect(() => {
    const currentUrlToClean = pdfUrl; // Capture the current URL for cleanup
    return () => {
      if (currentUrlToClean && currentUrlToClean.startsWith('blob:')) {
        URL.revokeObjectURL(currentUrlToClean);
      }
    };
  }, [pdfUrl]); // Re-run if pdfUrl changes, cleanup runs with the old value of pdfUrl

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 pt-3 space-y-3">
      <div className="flex flex-row items-center justify-between pb-2">
        <h3 className="flex items-center text-xl font-semibold leading-none tracking-tight text-primary">
          <FileTextIcon className="mr-2 h-5 w-5" />
          View PDF
        </h3>
      </div>
      
      <Input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="text-sm"
        aria-label="Upload PDF file"
      />
      {fileError && <p className="text-sm text-destructive">{fileError}</p>}
      
      {/* Container for the iframe with explicit fixed height */}
      <div className="mt-2 border rounded-md bg-muted w-full h-[500px]"> 
        {pdfUrl ? (
          <iframe
            key={pdfUrl} // Force re-render on URL change
            src={pdfUrl}
            title="PDF Viewer"
            type="application/pdf" // Explicitly set type
            className="w-full h-full block border-0" // Fills the 500px container
          >
            <p>Your browser does not support embedded PDFs. You can download the PDF <a href={pdfUrl} download>here</a>.</p>
          </iframe>
        ) : (
          <div className="flex items-center justify-center h-full bg-muted/50 p-4">
            <p className="text-muted-foreground text-center">Upload a PDF to view. Its content will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
