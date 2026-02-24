import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container mx-auto flex flex-col items-center justify-center gap-2 py-8 px-4 md:px-6 md:flex-row md:justify-between">
        <p className="text-sm">
          © {new Date().getFullYear()} Harivant Home Services. All rights
          reserved.
        </p>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="/terms" className="text-sm hover:underline">
            Terms
          </Link>
          <Link href="/privacy" className="text-sm hover:underline">
            Privacy
          </Link>
          <Link href="/data-safety" className="text-sm hover:underline">
            Data Safety
          </Link>
          <Link href="/moderation" className="text-sm hover:underline">
            Moderation
          </Link>
        </nav>
      </div>
    </footer>
  );
}
