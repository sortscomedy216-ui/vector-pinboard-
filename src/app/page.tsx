import Link from 'next/link';

export default function Page() {
  return (
    <section className="container grid items-center gap-6 pt-6 pb-8 md:py-10">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-center text-3xl font-extrabold leading-tight tracking-tighter sm:text-3xl md:text-5xl lg:text-6xl">
          Harivant Home Services
        </h1>
        <p className="max-w-[700px] text-center text-lg text-muted-foreground sm:text-xl">
          Connecting customers with trusted local service providers.
        </p>
      </div>
      <div className="mt-8 flex flex-col items-center space-y-2 text-center">
        <p className="text-lg font-semibold">Our Policies</p>
        <Link href="/data-safety" className="text-primary hover:underline">
          Data Safety
        </Link>
        <Link href="/moderation" className="text-primary hover:underline">
          Moderation
        </Link>
        <Link href="/privacy" className="text-primary hover:underline">
          Privacy Policy
        </Link>
        <Link href="/terms" className="text-primary hover:underline">
          Terms & Conditions
        </Link>
      </div>
    </section>
  );
}
