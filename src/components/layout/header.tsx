'use client';

import Link from 'next/link';
import { CircleUser, Plus, Search } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Logo from '@/components/logo';
import VisualSearchDialog from '@/components/search/visual-search-dialog';
import CreatePinDialog from '@/components/pins/create-pin-dialog';
import { mockUser } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Header() {
  const userAvatar = PlaceHolderImages.find((img) => img.id === mockUser.avatar);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <Link href="/home" className="flex items-center gap-2 font-semibold">
        <Logo className="h-7 w-7 text-primary" />
        <span className="font-headline text-2xl hidden sm:inline-block">Vektor Pinboard</span>
      </Link>
      <div className="flex-1">
        <Tabs defaultValue="home" className="hidden md:block">
          <TabsList className="bg-transparent">
            <TabsTrigger value="home" className="text-base" asChild>
              <Link href="/home">Home</Link>
            </TabsTrigger>
            <TabsTrigger value="explore" className="text-base">
              Explore
            </TabsTrigger>
            <TabsTrigger value="create" className="text-base" asChild>
                <CreatePinDialog>
                    <span>Create</span>
                </CreatePinDialog>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <VisualSearchDialog>
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12">
            <Search className="h-6 w-6" />
            <span className="sr-only">Visual Search</span>
          </Button>
        </VisualSearchDialog>
        <CreatePinDialog>
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 md:hidden">
            <Plus className="h-6 w-6" />
            <span className="sr-only">Create Pin</span>
          </Button>
        </CreatePinDialog>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" className="rounded-full h-10 w-10">
              {userAvatar ? (
                <Image src={userAvatar.imageUrl} alt={mockUser.name} width={40} height={40} className="rounded-full" data-ai-hint={userAvatar.imageHint} />
              ) : (
                <CircleUser className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/">Logout</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
