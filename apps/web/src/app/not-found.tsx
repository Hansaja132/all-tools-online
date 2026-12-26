import { Home, Search } from 'lucide-react';
import { Button } from '@tools-website/ui';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <div className="rounded-2xl bg-violet-50 p-5 text-violet-600 dark:bg-violet-950/30 dark:text-violet-400">
        <Search className="h-10 w-10" />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
        404
      </p>
      <h1 className="mt-2 text-2xl font-black text-zinc-900 dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        We couldn&apos;t find the page you were looking for. It may have moved or no longer exists.
      </p>
      <a href="/" className="mt-8">
        <Button>
          <Home className="mr-2 h-4 w-4" />
          Go to Home
        </Button>
      </a>
    </div>
  );
}
