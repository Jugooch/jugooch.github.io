import { ArrowDownIcon, FileTextIcon, GithubIcon, LinkedinIcon, MailIcon } from 'lucide-react';
import { Horizon } from '@/components/horizon';
import { profile } from '@/lib/site';

const socials = [
  { href: profile.github, label: 'GitHub', icon: GithubIcon },
  { href: profile.linkedin, label: 'LinkedIn', icon: LinkedinIcon },
  { href: `mailto:${profile.email}`, label: 'Email', icon: MailIcon },
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="hero relative isolate overflow-hidden border-b border-border"
    >
      <Horizon />
      <div className="shell pb-[52px] pt-[296px] md:pb-24 md:pt-[116px]">
        <p className="eyebrow mb-4">{profile.role}</p>
        <h1 id="hero-heading" className="text-[clamp(2.6rem,7vw,5.75rem)] font-bold leading-none tracking-[-0.045em] text-white">
          {profile.name}<span className="text-primary-soft">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#dfdfed] sm:text-xl md:w-1/2">
          I design and build web and mobile apps at Icarian Software Solutions. At Legends Global,
          I built features for a commerce platform serving 100+ storefronts and led day-to-day work for a team of nine.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3">
          <a href="#work" className="btn-primary px-3 py-3 text-sm sm:px-6 sm:text-base">
            View projects
            <ArrowDownIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-3 py-3 text-sm sm:px-6 sm:text-base"
          >
            <FileTextIcon className="h-4 w-4" aria-hidden="true" />
            View resume
          </a>
        </div>

        <ul className="mt-8 flex items-center gap-1" aria-label="Elsewhere">
          {socials.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center gap-2 rounded-md min-h-11 px-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
