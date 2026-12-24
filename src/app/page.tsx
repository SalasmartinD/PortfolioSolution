import ContactForm from "@/components/ContactForm";
import ExperienceList from "@/components/ExperienceList";
import Hero from "@/components/Hero";
import ProjectList from "@/components/ProjectList";
import { profile } from "@/data/profile";
import { projects, workProjects } from "@/data/projects";
function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="max-w-[720px] scroll-mt-16 py-16">
      <h2 className="meta mb-6 text-white!">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1152px] px-6 sm:px-10">
      <Hero projects={[...workProjects, ...projects.slice(0, 3)]} />
      <main>
        <Section id="trabajo" title="Trabajo profesional · AranguriApps">
          <ProjectList projects={workProjects} />
        </Section>
        <Section id="proyectos" title="Proyectos propios">
          <ProjectList projects={projects} />
        </Section>
        <Section id="experiencia" title="Experiencia y formación">
          <ExperienceList />
        </Section>
        <Section id="sobre-mi" title="Sobre mí">
          <div className="flex flex-col gap-4">
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Section>
        <Section id="contacto" title="Contacto">
          <ContactForm />
        </Section>
      </main>
    </div>
  );
}
