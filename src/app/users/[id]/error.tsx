"use client";

import { ErrorMessage } from "@/components/ui/ErrorMessage";

export default function UserDetailError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <ErrorMessage
        message={error.message || "Failed to load user details"}
        onRetry={reset}
      />
    </div>
  );
}
