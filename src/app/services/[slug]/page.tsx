import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { ServiceDetailSection } from "@/components/sections/services-section";
import { getPage, getService, getServices, getSite } from "@/lib/data";
import { EMPTY_STATIC_PARAM, servicePath, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const services = await getServices();
  return slugParams(services.map((s) => s.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) return {};
  const [site, service] = await Promise.all([getSite(), getService(slug)]);
  if (!service) return {};
  return pageMetadata(site, {
    path: servicePath(service.slug),
    title: service.seo?.title ?? service.title,
    description: service.seo?.description ?? service.summary,
  });
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) notFound();

  const [site, page, service] = await Promise.all([
    getSite(),
    getPage("services"),
    getService(slug),
  ]);
  if (!service) notFound();

  const shared = await sharedSections({ service });
  const breadcrumbs = [
    { name: site.ui.home, path: "/" },
    { name: page.header.title, path: "/services" },
    { name: service.title, path: servicePath(service.slug) },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(site, breadcrumbs), serviceJsonLd(site, service)]} />
      <SectionList
        order={page.detail.sections}
        sections={{
          ...shared,
          serviceDetail: (ctx) => (
            <ServiceDetailSection
              id={ctx.id}
              service={service}
              detailCopy={page.detail}
              ui={site.ui}
            />
          ),
        }}
      />
    </>
  );
}
