import type { Project } from "@/types/project";

export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="flex flex-col">
      {projects.map((project) => (
        <li key={project.id} id={`proyecto-${project.id}`} className="row grid gap-5 sm:grid-cols-[200px_1fr]">
          {project.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element -- la imagen puede venir de cualquier dominio
            <img src={project.image_url} alt="" loading="lazy" className="aspect-[16/10] w-full border border-[var(--line)] object-cover" />
          ) : (
            <div aria-hidden="true" className="meta flex aspect-[16/10] items-center justify-center border border-[var(--line)] bg-black">
              Sin captura
            </div>
          )}
          <div className="flex min-w-0 flex-col gap-2">
            <h3 className="text-lg font-semibold text-white">{project.title}</h3>
            <p>{project.short_description}</p>
            {project.contribution && (
              <p>
                <span className="text-white">Mi aporte:</span> {project.contribution}
              </p>
            )}
            {project.technologies && (
              <p className="meta">{project.technologies.split(",").map((t) => t.trim()).join(" · ")}</p>
            )}
            <p className="meta flex gap-4 text-white!">
              {project.live_demo_url && (
                <a href={project.live_demo_url} target="_blank" rel="noreferrer" className="underlined">{project.in_production ? "Ver en producción ↗" : "Demo ↗"}</a>
              )}
              {project.github_url ? (
                <a href={project.github_url} target="_blank" rel="noreferrer" className="underlined">Código ↗</a>
              ) : project.contribution ? null : (
                <span className="text-[var(--muted)]">Repositorio privado</span>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
