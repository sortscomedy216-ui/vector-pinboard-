'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ImageUp, Pin } from 'lucide-react';
import React from 'react';

export default function CreatePinDialog({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Pin Created!',
      description: 'Your new pin has been added to your board.',
      duration: 3000,
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[800px] bg-background p-0">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="p-6">
            <DialogTitle className="font-headline text-2xl">Create a new Pin</DialogTitle>
            <DialogDescription>Upload an image and add a description to share your idea.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-center w-full h-full">
                <Label
                  htmlFor="picture"
                  className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <ImageUp className="w-8 h-8 mb-4 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF</p>
                  </div>
                  <Input id="picture" type="file" className="hidden" />
                </Label>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input id="title" placeholder="e.g. Summer vacation ideas" className="col-span-3" />
              </div>
              <div>
                <Label htmlFor="description" className="text-right">
                  Description
                </Label>
                <Textarea id="description" placeholder="Tell everyone what your Pin is about" className="col-span-3 min-h-32" />
              </div>
            </div>
          </div>
          <DialogFooter className="bg-muted/50 p-6">
            <Button type="submit">
              <Pin className="mr-2 h-4 w-4" />
              Create Pin
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
