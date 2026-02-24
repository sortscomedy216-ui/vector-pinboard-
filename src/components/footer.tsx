import Link from 'next/link';
import { Mail, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <p className="text-sm text-center md:text-left">
            © {new Date().getFullYear()} Harivant Home Services. All rights
            reserved.
          </p>
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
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
        <div className="flex justify-center mt-6 gap-6">
          <a
            href="mailto:harivant77@gmail.com"
            aria-label="Email Harivant Home Services"
            className="text-muted-foreground hover:text-primary"
          >
            <Mail className="h-6 w-6" />
          </a>
          <a
            href="https://www.instagram.com/harivant24?igsh=MTJ6Y3BuNDQydnBycw=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Harivant Home Services on Instagram"
            className="text-muted-foreground hover:text-primary"
          >
            <Instagram className="h-6 w-6" />
          </a>
        </div>
      </div>
    </footer>
  );
}
