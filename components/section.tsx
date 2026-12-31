import { cn } from '@/lib/utils';

export function Section({
  id,
  title,
  intro,
  className,
  children,
}: {
  id: string;
  title: string;
  intro?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn('py-16 sm:py-24 lg:py-28', className)}>
      <div className="shell">
        <header className="mb-10 sm:mb-14">
          <h2 id={`${id}-heading`} className="section-title">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
