import { Pin } from '@/lib/types';
import PinCard from './pin-card';

interface PinGridProps {
  pins: Pin[];
}

export default function PinGrid({ pins }: PinGridProps) {
  return (
    <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 2xl:columns-6 gap-4 space-y-4 p-4">
      {pins.map((pin) => (
        <PinCard key={pin.id} pin={pin} />
      ))}
    </div>
  );
}
