"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <>
      <label htmlFor="project-search" className="mt-4 block">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mt-1 rounded border px-3 py-2"
        placeholder="Search projects..."
      />

      {filteredProjects.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="underline">
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4">No projects found.</p>
      )}
    </>
  );
}
