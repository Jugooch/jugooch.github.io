import { ArrowUpRightIcon, GithubIcon } from 'lucide-react';
import { BrowserFrame } from '@/components/browser-frame';
import { Section } from '@/components/section';
import { projects } from '@/lib/site';

export function Work() {
  return (
    <Section id="work" title="Selected projects">
      <div className="grid gap-x-[5vw] gap-y-[52px] md:grid-cols-2 md:gap-y-[70px]">
        {projects.map((project) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            aria-labelledby={`project-${project.id}-title`}
            className="flex min-w-0 flex-col gap-6"
          >
            <BrowserFrame image={project.image} />
            <div>
              <p className="text-sm text-muted-foreground">{project.meta}</p>
              <h3 id={`project-${project.id}-title`} className="mt-2 subsection-title">
                {project.title}
              </h3>
              <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{project.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                {project.live && (
                  <a href={project.live.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    {project.live.label}
                    <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.source && (
                  <a href={project.source.href} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <GithubIcon className="h-4 w-4" aria-hidden="true" />
                    {project.source.label}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
