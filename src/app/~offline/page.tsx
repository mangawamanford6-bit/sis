import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-semibold">You&apos;re offline</h1>
      <p className="max-w-md text-zinc-600">
        This page isn’t available without an internet connection. Reconnect and
        try again.
      </p>
      <Link className="font-medium underline" href="/">
        Try again
      </Link>
    </main>
  );
}
