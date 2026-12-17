import Link from "next/link";

import { Container } from "@/components/primitives/container";

type Crumb = { name: string; path: string };

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: Crumb[];
  breadcrumbLabel?: string;
};

/** Quiet title block for inner pages (large light serif, generous air). Renders the page's single <h1>. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <div>
      <Container className="pt-12 pb-section-sm md:pt-20">
        {breadcrumbs && breadcrumbs.length > 1 ? (
          <nav
            aria-label={breadcrumbLabel}
            className="mb-10 text-xs tracking-[0.22em] text-muted-foreground uppercase"
          >
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumbs.map((crumb, i) => {
                const last = i === breadcrumbs.length - 1;
                return (
                  <li key={crumb.path} className="flex items-center gap-2">
                    {last ? (
                      <span aria-current="page" className="text-foreground">
                        {crumb.name}
                      </span>
                    ) : (
                      <>
                        <Link href={crumb.path} className="hover:text-foreground">
                          {crumb.name}
                        </Link>
                        <span aria-hidden="true">/</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
        {eyebrow ? (
          <p className="text-xs tracking-[0.28em] text-primary uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-5 max-w-5xl text-5xl leading-[1.04] sm:text-6xl lg:text-8xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{subtitle}</p>
        ) : null}
      </Container>
    </div>
  );
}
