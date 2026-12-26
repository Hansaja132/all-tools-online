'use client';

import * as React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Root layout may be broken here; log safely without exposing internals to the user.
    if (process.env.NODE_ENV !== 'production') {
      console.error('Unhandled application error', error?.name, error?.digest);
    }
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'sans-serif', background: '#fafafa', color: '#18181b' }}>
        <div style={{ maxWidth: 480, margin: '0 auto', padding: '96px 24px', textAlign: 'center' }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 12px' }}>Something Went Wrong</h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: '#52525b', margin: '0 0 28px' }}>
            We hit an unexpected problem. Please reload the page, or come back in a few minutes.
          </p>
          {error?.digest && (
            <p style={{ fontSize: 12, color: '#71717a', margin: '0 0 20px' }}>
              Reference: {error.digest}
            </p>
          )}
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: '11px 20px',
              borderRadius: 12,
              border: 0,
              background: '#7c3aed',
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
