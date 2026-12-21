import { getVisibleAffiliateResources } from "@/lib/affiliate-resources";

interface RecommendedResourcesProps {
  slug: string;
}

/**
 * Renders only when the slug has at least one item with a real https URL
 * configured in src/lib/affiliate-resources.ts. Empty affiliate slots stay hidden.
 */
export default function RecommendedResources({ slug }: RecommendedResourcesProps) {
  const group = getVisibleAffiliateResources(slug);
  if (!group) return null;

  return (
    <section
      aria-label={group.heading ?? "Recommended tools and resources"}
      className="mt-10 border-t border-zinc-200 pt-8 dark:border-zinc-800"
    >
      <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {group.heading ?? "Recommended tools & resources"}
      </h2>
      {group.intro ? (
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {group.intro}
        </p>
      ) : null}
      <ul className="mt-5 space-y-4">
        {group.items.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel={
                item.affiliate
                  ? "sponsored noopener noreferrer"
                  : "noopener noreferrer"
              }
              className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {item.title}
            </a>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.description}
              {item.affiliate ? (
                <span className="ml-1 text-xs text-zinc-400">(partner link)</span>
              ) : null}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
