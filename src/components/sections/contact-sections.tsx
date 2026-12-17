import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/features/contact-form";
import { MapEmbed } from "@/components/features/map-embed";
import { Section } from "@/components/primitives/section";
import type { SectionCopy, Service, Site } from "@/lib/schema";
import { directionsHref, formatAddress, hoursRows, mapEmbedSrc, telHref } from "@/lib/site-utils";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

export function ContactMainSection({
  id,
  tone = "default",
  site,
  services,
  privacyHref,
}: SectionBaseProps & {
  site: Site;
  services: Service[];
  privacyHref: string | null;
}) {
  const { contact, pages, ui, forms } = site;
  const hours = hoursRows(site, ui);

  return (
    <Section aria-labelledby={id} tone={tone}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeader id={id} copy={pages.contact.form} />
          <ContactForm
            copy={ui.form}
            privacy={{ label: ui.cookie.policyLink, href: privacyHref }}
            services={services.map((s) => ({ value: s.slug, label: s.title }))}
            endpoint={forms.endpoint}
          />
        </div>

        <aside className="lg:col-span-5">
          <div className="bg-surface p-8 md:p-10">
            <h2 className="font-heading text-2xl">{pages.contact.info.title}</h2>
            {pages.contact.info.subtitle ? (
              <p className="mt-2 text-sm text-muted-foreground">{pages.contact.info.subtitle}</p>
            ) : null}

            <dl className="mt-6 space-y-5 border-t border-border pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
                    {ui.contactInfo.phone}
                  </dt>
                  <dd className="mt-1 text-base">
                    <a href={telHref(contact.phone)} className="transition-colors duration-700 hover:text-primary">
                      {contact.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
                    {ui.contactInfo.email}
                  </dt>
                  <dd className="mt-1 text-base">
                    <a href={`mailto:${contact.email}`} className="transition-colors duration-700 hover:text-primary">
                      {contact.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
                    {ui.contactInfo.address}
                  </dt>
                  <dd className="mt-1 leading-relaxed">{formatAddress(site)}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
                    {ui.contactInfo.hours}
                  </dt>
                  <dd className="mt-1 space-y-1">
                    {hours.map((row) => (
                      <p key={row.day}>
                        <span>{row.label}:</span> {row.value}
                      </p>
                    ))}
                    {contact.hoursNote ? (
                      <p className="text-xs text-muted-foreground">{contact.hoursNote}</p>
                    ) : null}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </Section>
  );
}

export function MapSection({
  id,
  tone = "surface",
  copy,
  site,
}: SectionBaseProps & {
  copy: SectionCopy;
  site: Site;
}) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <SectionHeader id={id} copy={copy} />
      <MapEmbed
        src={mapEmbedSrc(site)}
        title={site.ui.map.iframeTitle}
        loadLabel={site.ui.map.load}
        note={site.ui.map.note}
        directionsHref={directionsHref(site)}
        directionsLabel={site.ui.getDirections}
        externalLabel={site.ui.externalLinkSuffix}
      />
    </Section>
  );
}
