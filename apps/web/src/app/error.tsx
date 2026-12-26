'use client';

import * as React from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Button } from '@tools-website/ui';
import { logClientError } from '../lib/errors/messages';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    logClientError('Unhandled page error', error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <div className="rounded-2xl bg-red-50 p-5 text-red-600 dark:bg-red-950/30 dark:text-red-400">
        <AlertTriangle className="h-10 w-10" />
      </div>
      <h1 className="mt-6 text-2xl font-black text-zinc-900 dark:text-white">
        Something Went Wrong
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        We hit an unexpected problem while loading this page. Please try again, or head back to the home page.
      </p>
      {error?.digest && (
        <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
          Reference: {error.digest}
        </p>
      )}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button type="button" onClick={reset}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
        <a href="/">
          <Button type="button" variant="outline">
            <Home className="mr-2 h-4 w-4" />
            Go to Home
          </Button>
        </a>
      </div>
    </div>
  );
}
