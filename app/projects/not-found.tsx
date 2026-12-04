import Link from "next/link";

export default function ProjectsNotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Project not found</h1>
      <p className="mt-2">We couldn&apos;t find that page in our projects.</p>
      <Link href="/" className="mt-4 inline-block underline">
        Back to Home
      </Link>
    </main>
  );
}
