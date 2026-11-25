// app/projects/page.tsx
export const metadata = { title: "Projects | Corsiga" };

const projects = [
  { id: 1, name: "Math", description: "sakto ra sa utok." },
  { id: 2, name: "Arts", description: "my fav subject." },
  { id: 3, name: "Programming", description: "maka opaw T-T." },
];

export default function ProjectsPage() {
  return (

    <div>
      <h1>Projects</h1>
      <p>nothing to show here so get outta here</p>
    </div>
  );
}
