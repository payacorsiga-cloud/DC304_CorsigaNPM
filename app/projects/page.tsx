
// app/projects/page.tsx
export const metadata = { title: "Projects | Corsiga" };

const projects = [
  { id: 1, name: "Math", description: "sakto ra sa utok." },
  { id: 2, name1: "Arts", description: "my fav subject." },
  { id: 3, name2: "Programming", description: "maka opaw T-T." },
];

export default function ProjectsPage() {
  return (
    <div>
      <h1>Projects</h1>
      <p>nothing to show here so get outta here</p>

      {projects.map((project) => (
        <div key={project.id}>
          <h2>{project.name}</h2>
          <p>{project.description}</p>
        </div>
      ))}
     
    </div>
  );
}
