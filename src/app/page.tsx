import Link from 'next/link';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Hello, World!</h1>
      <p className="mt-4 text-lg">Your legal pages are ready.</p>
      <div className="mt-8 flex flex-col space-y-2 text-center">
        <Link href="/data-safety" className="text-blue-500 hover:underline">
          Data Safety
        </Link>
        <Link href="/moderation" className="text-blue-500 hover:underline">
          Moderation
        </Link>
        <Link href="/privacy" className="text-blue-500 hover:underline">
          Privacy Policy
        </Link>
        <Link href="/terms" className="text-blue-500 hover:underline">
          Terms & Conditions
        </Link>
      </div>
    </main>
  );
}
