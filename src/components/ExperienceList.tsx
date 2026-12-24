import { experience } from "@/data/experience";

export default function ExperienceList() {
  return (
    <div className="flex flex-col">
      {experience.map((entry) => (
        <details key={entry.title} className="row group">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4">
            <span className="font-medium text-white">{entry.title}</span>
            <span className="meta flex shrink-0 gap-3">
              <span className="hidden sm:inline">{entry.period}</span>
              <span aria-hidden="true" className="group-open:rotate-45 transition-transform">+</span>
            </span>
          </summary>
          <p className="meta mt-2 sm:hidden">{entry.period}</p>
          <p className="mt-3">{entry.description}</p>
          <p className="meta mt-3">{entry.technologies.join(" · ")}</p>
        </details>
      ))}
    </div>
  );
}
