import PinGrid from '@/components/pins/pin-grid';
import { mockPins } from '@/lib/data';

export default function HomePage() {
  return (
    <div className="p-4 md:p-6">
      <PinGrid pins={mockPins} />
    </div>
  );
}
