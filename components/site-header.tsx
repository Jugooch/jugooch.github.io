import { navItems, profile } from '@/lib/site';

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-height)] border-b border-[#242427] bg-[#050608fa] text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="shell flex h-full items-center justify-between gap-4">
        <a href="#top" className="wordmark">
          <span aria-hidden="true" className="sm:hidden">JG</span>
          <span className="sr-only sm:not-sr-only">{profile.name}</span>
        </a>
        <div className="flex items-center gap-4 sm:gap-7">
          <ul className="flex items-center gap-3 text-[13px] sm:text-sm text-muted-foreground sm:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center text-sm text-primary-soft md:inline-flex"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
