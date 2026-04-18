export const metadata = {
  title: "projects — johnny betancourt",
  description: "things i'm building or have built.",
};

const PROJECTS = [
  {
    name: "Dream Surfacer",
    description: "TBD — add description.",
    url: "#",
  },
  {
    name: "this site",
    description: "the thing you're looking at. built from scratch.",
    url: "https://github.com/johnnybetancourt/johnnybetancourt-site",
  },
];

export default function ProjectsPage() {
  return (
    <div>
      <h1>
        <span className="italic-serif">projects</span>
      </h1>
      <p className="mt-6 text-lg" style={{ color: "var(--color-muted)" }}>
        things i&apos;m working on or have built.
      </p>

      <div className="mt-16 space-y-8">
        {PROJECTS.map((project) => (
                    <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <h2 className="group-hover:opacity-60 transition-opacity">
              <span className="italic-serif">{project.name}</span>
            </h2>
            <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
              {project.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}