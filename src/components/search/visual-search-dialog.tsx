'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getVisualSuggestions } from '@/app/actions';
import { Loader2, ImageUp, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

type Suggestion = {
  description: string;
};

const fileToDataUri = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default function VisualSearchDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setSuggestions([]);
      setError(null);
    }
  };

  const handleSearch = async () => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload an image to search.',
      });
      return;
    }

    setLoading(true);
    setError(null);
    setSuggestions([]);

    try {
      const dataUri = await fileToDataUri(file);
      const result = await getVisualSuggestions(dataUri);

      if (result.error) {
        throw new Error(result.error);
      }
      if (result.suggestions) {
        setSuggestions(result.suggestions);
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      toast({
        variant: 'destructive',
        title: 'Search Failed',
        description: err.message || 'Could not get suggestions.',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const onOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
        // Reset state when closing
        setFile(null);
        setPreview(null);
        setLoading(false);
        setSuggestions([]);
        setError(null);
    }
    setOpen(isOpen);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Visual Search</DialogTitle>
          <DialogDescription>Upload an image to find visually similar pins.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="visual-search-file"
                className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted relative"
              >
                {preview ? (
                  <Image src={preview} alt="Preview" layout="fill" objectFit="contain" className="rounded-lg p-2" />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <ImageUp className="w-8 h-8 mb-4 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">Click to upload</span>
                    </p>
                    <p className="text-xs text-muted-foreground">PNG, JPG, GIF</p>
                  </div>
                )}
                <Input id="visual-search-file" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
              </label>
            </div>
            <Button onClick={handleSearch} disabled={loading || !file} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Find Similar Pins
                </>
              )}
            </Button>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold font-headline text-lg">Suggestions</h3>
            {loading && (
              <div className="grid grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="bg-muted animate-pulse rounded-lg aspect-square w-full"></div>
                    <div className="bg-muted animate-pulse h-4 w-3/4 rounded-md"></div>
                  </div>
                ))}
              </div>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {suggestions.length > 0 && (
              <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="group relative break-inside-avoid overflow-hidden rounded-lg">
                    <Image
                      src={`https://picsum.photos/seed/${suggestion.description.slice(0,10)}/${300}/${300}`}
                      alt={suggestion.description}
                      width={300}
                      height={300}
                      className="w-full h-auto"
                      data-ai-hint={suggestion.description.split(" ").slice(0,2).join(" ")}
                    />
                    <div className="absolute inset-0 bg-black/50 p-2 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                      <p>{suggestion.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {!loading && suggestions.length === 0 && !error && (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg h-full">
                    <Wand2 className="h-10 w-10 mb-4"/>
                    <p>Your suggestions will appear here.</p>
                </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
