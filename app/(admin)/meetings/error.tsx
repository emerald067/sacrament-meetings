"use client";

import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function MeetingError({
  error,
  reset,
}: ErrorProps) {
  return (
    <div className="mx-auto max-w-2xl space-y-5 p-8 text-center">
      <h2 className="text-2xl font-bold">
        Something went wrong!
      </h2>

      <p>
        We couldn&apos;t load the meeting information.
        Please try again.
      </p>

      {error.digest && (
        <p className="text-sm text-gray-500">
          Error reference: {error.digest}
        </p>
      )}

      <button
        onClick={reset}
        className="rounded-md bg-blue-700 px-5 py-2 text-white"
      >
        Try Again
      </button>

      <div>
        <Link href="/meetings" className="text-blue-700 underline">
          Return to Meetings
        </Link>
      </div>
    </div>
  );
}