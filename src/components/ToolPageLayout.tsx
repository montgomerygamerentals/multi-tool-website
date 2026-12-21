import Link from "next/link";
import AdUnit from "@/components/AdUnit";
import RecommendedResources from "@/components/RecommendedResources";
import RelatedTools from "@/components/RelatedTools";
import ToolGuide from "@/components/ToolGuide";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import {
  brandedTitle,
  CONTENT_UPDATED,
  SITE_ALTERNATE_NAME,
  SITE_LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { getToolGuide } from "@/lib/tool-guides";
import { getToolSeo } from "@/lib/tool-seo";
import { categoryLabels, getCategoryPath } from "@/lib/tools";
import type { Tool } from "@/lib/tools";

interface ToolPageLayoutProps {
  tool: Tool;
  children: React.ReactNode;
}

export default function ToolPageLayout({
  tool,
  children,
}: ToolPageLayoutProps) {
  const toolUrl = `${SITE_URL}/tools/${tool.slug}`;
  const guide = getToolGuide(tool.slug);
  const categoryLabel = categoryLabels[tool.category];
  const categoryPath = getCategoryPath(tool.category);
  const seo = getToolSeo(tool);
  const isoModified = CONTENT_UPDATED.toISOString();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "All Tools",
          item: `${SITE_URL}/tools`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: categoryLabel,
          item: `${SITE_URL}${categoryPath}`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: tool.name,
          item: toolUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${toolUrl}#webpage`,
      url: toolUrl,
      name: brandedTitle(seo.title),
      description: seo.description,
      dateModified: isoModified,
      isPartOf: {
        "@type": "WebSite",
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAME,
        url: SITE_URL,
      },
      about: {
        "@id": `${toolUrl}#app`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": `${toolUrl}#app`,
      name: tool.name,
      alternateName: seo.title,
      description: seo.description,
      url: toolUrl,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web browser",
      browserRequirements: "Requires JavaScript",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAME,
        legalName: SITE_LEGAL_NAME,
        url: SITE_URL,
      },
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-6 text-sm text-zinc-500 dark:text-zinc-400"
      >
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li>
            <Link
              href="/"
              className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/tools"
              className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              All Tools
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={categoryPath}
              className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              {categoryLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-700 dark:text-zinc-300">{tool.name}</li>
        </ol>
      </nav>

      <header className="mb-8">
        <div className="mb-2 flex items-center gap-3">
          <span className="text-4xl" role="img" aria-hidden="true">
            {tool.icon}
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {tool.name}
          </h1>
        </div>
        <p className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {guide?.whatItDoes ?? tool.description}
        </p>
      </header>

      <div className="min-w-0">{children}</div>

      <AdUnit slot={ADSENSE_SLOTS.toolMid} label="Advertisement" minHeight={100} />

      {guide ? <ToolGuide toolName={tool.name} guide={guide} /> : null}

      <RecommendedResources slug={tool.slug} />

      <AdUnit slot={ADSENSE_SLOTS.toolBottom} label="Advertisement" minHeight={100} />

      <RelatedTools tool={tool} />
    </div>
  );
}
