import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-background border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-lg font-bold">
          Harivant Home Services
        </Link>
      </div>
    </header>
  );
}
