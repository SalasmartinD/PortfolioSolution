import { profile } from "@/data/profile";
import type { Project } from "@/types/project";
import LocalTime from "./LocalTime";
import Minesweeper from "./Minesweeper";

const links = [
  { label: "Email", href: `mailto:${profile.contact.email}` },
  { label: "GitHub", href: profile.contact.github },
  { label: "LinkedIn", href: profile.contact.linkedin },
  { label: "WhatsApp", href: profile.contact.whatsapp },
];

export default function Hero({ projects }: { projects: Project[] }) {
  return (
    <header className="grid min-h-screen grid-cols-[minmax(0,1fr)] items-center gap-16 py-16 lg:grid-cols-[minmax(0,480px)_auto] lg:justify-between">
      <div className="enter flex min-w-0 flex-col gap-6">
        <h1 className="text-5xl font-semibold leading-none tracking-tight text-white">
          Martín
          <br />
          Salas
        </h1>
        <p className="meta leading-relaxed text-white!">
          {profile.role}
          <br />
          {profile.current}
        </p>
        <p className="text-[17px] leading-relaxed text-white">
          Hago <a href="#proyectos" className="underlined">aplicaciones web</a> de punta a punta y les meto{" "}
          <a href="#experiencia" className="underlined">IA</a> donde sirve. Antes anduve entre{" "}
          <a href="#experiencia" className="underlined">fierros y redes</a>; por eso me gusta entender el
          sistema completo.
        </p>

        <nav aria-label="Secciones" className="meta flex flex-wrap gap-x-4 gap-y-2 text-white!">
          <a href="#trabajo" className="hover-accent">Trabajo</a>
          <a href="#proyectos" className="hover-accent">Proyectos</a>
          <a href="#experiencia" className="hover-accent">Experiencia</a>
          <a href="#sobre-mi" className="hover-accent">Sobre mí</a>
          <a href="#contacto" className="hover-accent">Contacto</a>
        </nav>

        {projects.length > 0 && (
          <ul className="meta flex flex-col text-white!">
            {projects.map((project) => (
              <li key={project.id}>
                <a href={`#proyecto-${project.id}`} className="hover-accent flex justify-between gap-4 py-1">
                  <span className="truncate">▸ {project.title}</span>
                  <span className="shrink-0 text-[var(--muted)]">{project.contribution ? "AranguriApps" : project.technologies.split(",")[0]}</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="meta flex flex-wrap items-center justify-between gap-3">
          <LocalTime />
          <span className="flex gap-4">
            {links.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="hover-accent">
                {label}
              </a>
            ))}
          </span>
        </div>
      </div>

      <div className="enter enter-late flex justify-center">
        <Minesweeper />
      </div>
    </header>
  );
}
