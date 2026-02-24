import Link from 'next/link';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

export default function Page() {
  const heroImage = placeholderImages.homePageHero;

  return (
    <section className="container grid items-center justify-center gap-6 pt-12 pb-8 md:py-20">
      <div className="flex flex-col items-center gap-6">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          width={heroImage.width}
          height={heroImage.height}
          className="rounded-lg shadow-xl"
          data-ai-hint={heroImage.hint}
          priority
        />
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-center text-3xl font-extrabold leading-tight tracking-tighter sm:text-3xl md:text-5xl lg:text-6xl text-primary">
            Harivant Home Services
          </h1>
          <p className="max-w-[700px] text-center text-lg text-muted-foreground sm:text-xl">
            Connecting customers with trusted local service providers.
          </p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link
          href="/data-safety"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Data Safety
        </Link>
        <Link
          href="/moderation"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Moderation
        </Link>
        <Link
          href="/privacy"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Privacy Policy
        </Link>
        <Link
          href="/terms"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Terms & Conditions
        </Link>
      </div>
    </section>
  );
}
