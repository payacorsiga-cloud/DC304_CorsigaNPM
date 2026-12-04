import type { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header className="border-b px-8 py-4">
        <h2 className="text-lg font-semibold">My Projects</h2>
      </header>
      {children}
    </>
  );
}
