import { getProject, projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;

  // Simulate a slow data request so the route's loading screen can be demonstrated.
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project page failed intentionally for the error demo.");
  }

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="mt-2">{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="underline">
        Back to Projects
      </Link>
    </main>
  );
}
