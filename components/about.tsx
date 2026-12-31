import Image from 'next/image';
import { Section } from '@/components/section';
import { education, skills } from '@/lib/site';

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Get to know me">
      <div className="grid gap-10 md:grid-cols-[220px_1fr] md:gap-14 lg:grid-cols-[260px_1fr]">
        <Image
          src="/justice-2026.webp"
          alt="Portrait of Justice Gooch"
          width={640}
          height={640}
          sizes="(min-width: 1024px) 260px, (min-width: 768px) 220px, 180px"
          className="h-auto w-44 rounded-2xl border border-border object-cover md:w-full"
        />
        <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            Hi, I&apos;m Justice. I love to build cool solutions that people really enjoy using. That&apos;s why
            every step of the process is important to me, from the initial planning and conversations with clients
            to writing the code and making fixes after launch. Being involved throughout the whole process helps
            me keep the user experience in mind every step of the way.
          </p>
          <p>
            In my free time, I love to watch anime like Vinland Saga, play video games like Final Fantasy XIV,
            and hike and explore new places. Lately, I&apos;ve also been learning how to make video games using
            Godot, Unreal Engine, and agentic coding workflows. Learning a new skill from scratch is always
            super fun and satisfying.
          </p>
          <p>
            I&apos;m currently looking for a new role in software where I can put that same creativity and
            passion to work.{' '}
            <a className="text-primary-soft underline underline-offset-4" href="#contact">
              Let&apos;s build something cool together!
            </a>
          </p>
        </div>
      </div>

      <div id="skills" className="mt-20">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Skills</h3>
        <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ category, items }) => (
            <div key={category} className="border-t border-border pt-4">
              <dt className="font-semibold text-primary-soft">{category}</dt>
              <dd className="mt-2 text-pretty leading-7 text-muted-foreground">{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-14">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Education</h3>
        <ul className="mt-5 grid gap-6 md:grid-cols-2">
          {education.map((item) => (
            <li key={item.school}>
              <p className="font-medium">{item.degree}</p>
              <p className="text-muted-foreground">{item.school}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.honors}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
