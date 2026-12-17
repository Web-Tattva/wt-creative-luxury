import { Button, Container, SmartLink } from "@/components/primitives";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import type { Site } from "@/lib/schema";
import { telHref } from "@/lib/site-utils";

import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { SiteLogo } from "./site-logo";

export function Header({ site }: { site: Site }) {
  const { ui, nav } = site;
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background">
      <Container className="flex h-header items-center justify-between gap-4">
        <SiteLogo site={site} homeLabel={ui.home} preload />

        <nav aria-label={ui.menuTitle} className="hidden xl:block">
          <NavLinks links={nav.main} className="flex items-center gap-2" externalLabel={ui.externalLinkSuffix} />
        </nav>

        <div className="flex items-center gap-1">
          {site.features.themeToggle ? <ThemeToggle label={ui.toggleTheme} /> : null}
          <Button asChild variant="outline" className="ml-3 hidden h-10 rounded-none border-foreground/70 bg-transparent px-5 text-xs tracking-[0.2em] uppercase shadow-none transition-colors duration-700 hover:bg-foreground hover:text-background xl:inline-flex">
            <SmartLink href={nav.cta.href} externalLabel={ui.externalLinkSuffix}>
              {nav.cta.label}
            </SmartLink>
          </Button>
          <MobileMenu
            links={nav.main}
            cta={nav.cta}
            title={ui.menuTitle}
            openLabel={ui.openMenu}
            closeLabel={ui.closeMenu}
            externalLabel={ui.externalLinkSuffix}
            callLabel={ui.callNow}
            telHref={telHref(site.contact.phone)}
          />
        </div>
      </Container>
    </header>
  );
}
