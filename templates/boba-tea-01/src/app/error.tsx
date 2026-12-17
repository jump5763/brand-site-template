"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="grid flex-1 place-items-center px-6 py-16 text-center">
      <div className="max-w-md">
        <h1 className="t-h2">Something went wrong</h1>
        <p className="t-body mt-3 text-muted-foreground">
          The page could not be rendered. Fix the reported issue or try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="t-body mt-6 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
