import { Pin, Board, User } from './types';

export const mockUser: User = {
  name: 'Alex Doe',
  avatar: 'user-avatar-1',
};

export const mockPins: Pin[] = [
  { id: 'pin-1', image: 'pin-img-1', title: 'Mountain View', description: 'A beautiful view of the mountains at sunset.' },
  { id: 'pin-2', image: 'pin-img-2', title: 'Ocean Waves', description: 'Calm ocean waves on a sandy beach.' },
  { id: 'pin-3', image: 'pin-img-3', title: 'Forest Trail', description: 'A serene trail through a lush green forest.' },
  { id: 'pin-4', image: 'pin-img-4', title: 'City Lights', description: 'A stunning photo of a city skyline at night.' },
  { id: 'pin-5', image: 'pin-img-5', title: 'Abstract Art', description: 'Colorful abstract painting with bold strokes.' },
  { id: 'pin-6', image: 'pin-img-6', title: 'Minimalist Interior', description: 'A clean and minimalist interior design.' },
  { id: 'pin-7', image: 'pin-img-7', title: 'Cozy Cafe', description: 'A warm and inviting local coffee shop.' },
  { id: 'pin-8', image: 'pin-img-8', title: 'Vintage Car', description: 'A classic vintage car on a scenic road.' },
  { id: 'pin-9', image: 'pin-img-9', title: 'Gourmet Dish', description: 'An exquisitely plated gourmet meal.' },
  { id: 'pin-10', image: 'pin-img-10', title: 'Exotic Plant', description: 'Close-up of a rare and exotic plant.' },
  { id: 'pin-11', image: 'pin-img-11', title: 'Modern Architecture', description: 'Striking lines of a modern building.' },
  { id: 'pin-12', image: 'pin-img-12', title: 'Autumn Leaves', description: 'A carpet of colorful autumn leaves.' },
  { id: 'pin-13', image: 'pin-img-13', title: 'Street Fashion', description: 'A stylish outfit from a street fashion blog.' },
  { id: 'pin-14', image: 'pin-img-14', title: 'Cute Puppy', description: 'An adorable puppy playing in a field.' },
  { id: 'pin-15', image: 'pin-img-15', title: 'Starry Night', description: 'A clear night sky full of stars.' },
];

export const mockBoards: Board[] = [
    { id: 'board-1', name: 'Travel Inspiration', coverImage: 'pin-img-1', pinCount: 23 },
    { id: 'board-2', name: 'Home Decor', coverImage: 'pin-img-6', pinCount: 58 },
    { id: 'board-3', name: 'Food & Recipes', coverImage: 'pin-img-9', pinCount: 112 },
    { id: 'board-4', name: 'Art & Design', coverImage: 'pin-img-5', pinCount: 76 },
]
