import { ArrowDownIcon, GithubIcon, LinkedinIcon, MailIcon } from 'lucide-react';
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
      <div className="shell">
        <h1 id="hero-heading">{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-intro">
          I design and build web and mobile apps at Icarian Software Solutions. At Legends Global,
          I built features for a commerce platform serving 100+ storefronts and led day-to-day work for a team of nine.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3.5 md:gap-6">
          <a href="#work" className="btn-primary px-4 py-3 sm:text-base md:px-6">
            View projects
            <ArrowDownIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium underline decoration-[#59836b] underline-offset-[6px] hover:text-primary-soft sm:text-base"
          >
            View resume
          </a>
        </div>

        <ul className="mt-3.5 flex items-center gap-1 md:col-start-2 md:row-start-4 md:mt-6 md:justify-self-end" aria-label="Elsewhere">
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
