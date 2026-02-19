'use client';

import React from 'react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Pin } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { mockBoards } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';

export default function SavePinDialog({ pin, children }: { pin: Pin; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const { toast } = useToast();
  const pinImage = PlaceHolderImages.find((img) => img.id === pin.image);

  const handleSave = (boardName: string) => {
    toast({
      title: 'Pin Saved!',
      description: `Saved to ${boardName}.`,
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline text-xl">Save to a Board</DialogTitle>
          <DialogDescription>Choose a board to organize your new Pin.</DialogDescription>
        </DialogHeader>
        <div className="flex items-center space-x-4">
          {pinImage && (
            <Image
              src={pinImage.imageUrl}
              alt={pin.title}
              width={100}
              height={100}
              className="rounded-md"
              data-ai-hint={pinImage.imageHint}
            />
          )}
          <h3 className="font-bold">{pin.title}</h3>
        </div>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {mockBoards.map((board) => (
            <div
              key={board.id}
              className="flex items-center justify-between p-2 rounded-md hover:bg-muted"
            >
              <div className="flex items-center gap-3">
                <Image
                    src={PlaceHolderImages.find(p => p.id === board.coverImage)?.imageUrl || ''}
                    width={40}
                    height={40}
                    alt={board.name}
                    className='rounded-md'
                    data-ai-hint={PlaceHolderImages.find(p => p.id === board.coverImage)?.imageHint}
                />
                <span>{board.name}</span>
              </div>
              <Button size="sm" onClick={() => handleSave(board.name)}>
                <Save className="mr-2 h-4 w-4" /> Save
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
