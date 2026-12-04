"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <main className="p-8">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p className="mt-2">{error.message}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 underline"
      >
        Try again
      </button>
    </main>
  );
}
