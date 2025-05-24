
'use client';

import type React from 'react';
// Removed Card, CardContent, CardHeader, CardTitle imports from '@/components/ui/card'
import { Input } from '@/components/ui/input';
import { FileTextIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

interface PdfViewerProps {
  // key prop will be used for resetting by changing it
}

export function PdfViewer(props: PdfViewerProps): React.JSX.Element {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl(null);
    }
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        if (pdfUrl) {
          URL.revokeObjectURL(pdfUrl);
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
  
  useEffect(() => {
    const currentPdfUrlForCleanup = pdfUrl;
    return () => {
      if (currentPdfUrlForCleanup && currentPdfUrlForCleanup.startsWith('blob:')) {
        URL.revokeObjectURL(currentPdfUrlForCleanup);
      }
    };
  }, [pdfUrl]);


  return (
    <div className="p-4 border rounded-lg shadow-md bg-card text-card-foreground space-y-3">
      <h3 className="flex items-center text-xl font-medium text-primary">
        <FileTextIcon className="mr-2 h-5 w-5" />
        View PDF
      </h3>
      <Input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="text-sm"
        aria-label="Upload PDF file"
      />
      {fileError && <p className="text-sm text-destructive">{fileError}</p>}
      
      <div className="mt-2 border rounded-md bg-muted w-full h-[500px]"> {/* Fixed height container for iframe */}
        {pdfUrl ? (
          <iframe
            key={pdfUrl}
            src={pdfUrl}
            title="PDF Viewer"
            type="application/pdf"
            className="w-full h-full block border-0" 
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
