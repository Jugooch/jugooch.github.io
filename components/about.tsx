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
            Hi, I’m Justice. My favorite part of building software is watching someone use a thing that started
            as a sketch. That’s why I like to stay involved from the first conversation with a client through
            the Figma prototype, the code and the fixes that come after launch.
          </p>
          <p>
            I love anime, hiking new trails and playing video games, especially MMOs like Final Fantasy XIV.
            Lately I’ve been teaching myself game development in Unreal Engine by making my own cozy RPG.
            I started from scratch, and half the fun is figuring out how to make the little things work.
          </p>
          <p>
            I’m looking for a team where I can keep building hands-on, learn from the people around me
            and bring ideas of my own. If that sounds like your team, <a className="text-primary-soft underline underline-offset-4" href="#contact">I’d love to talk</a>.
          </p>
        </div>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="text-xl font-semibold">Skills</h3>
          <p className="mt-2 text-sm text-muted-foreground">What I reach for day to day.</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Core skills">
            {skills.core.map((skill) => (
              <li key={skill} className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm font-medium text-foreground">
                {skill}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">Also comfortable with</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skills.supporting.join(' · ')}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold">Education</h3>
          <ul className="mt-5 space-y-6">
            {education.map((item) => (
              <li key={item.school}>
                <p className="font-medium">{item.degree}</p>
                <p className="text-muted-foreground">{item.school}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.honors}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
