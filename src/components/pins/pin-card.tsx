import Image from 'next/image';
import { Pin } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';
import SavePinDialog from './save-pin-dialog';

interface PinCardProps {
  pin: Pin;
}

export default function PinCard({ pin }: PinCardProps) {
  const pinImage = PlaceHolderImages.find((img) => img.id === pin.image);

  if (!pinImage) {
    return null;
  }

  return (
    <div className="group relative break-inside-avoid overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
      <Image
        src={pinImage.imageUrl}
        alt={pin.title}
        width={500}
        height={Math.random() * (800 - 400) + 400}
        className="w-full h-auto"
        data-ai-hint={pinImage.imageHint}
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
        <div>
          <h3 className="font-headline text-lg text-white font-bold drop-shadow-md">{pin.title}</h3>
        </div>
        <div className="flex justify-end">
            <SavePinDialog pin={pin}>
                <Button variant="primary" size="sm">
                    <Save className="mr-2 h-4 w-4" />
                    Save
                </Button>
            </SavePinDialog>
        </div>
      </div>
    </div>
  );
}
