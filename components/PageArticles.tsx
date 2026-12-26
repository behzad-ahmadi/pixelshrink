import Link from "next/link";
import { GUIDES } from "@/lib/guides";

/**
 * Related-guide links for a tool page. Link cards only: the full article
 * lives on the standalone guide so tool pages do not duplicate guide copy
 * and compete with it for the same queries.
 */
export default function PageArticles({ path }: { path: string }) {
  const guides = GUIDES.filter((guide) => guide.tool === path);
  if (!guides.length) return null;
  return (
    <section aria-label="Related guides" className="mt-12">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        Related guides
      </h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => (
          <li
            key={guide.slug}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"
          >
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              <Link
                href={`/guides/${guide.slug}`}
                className="hover:text-blue-700 hover:underline dark:hover:text-blue-300"
              >
                {guide.title}
              </Link>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {guide.description}
            </p>
          </li>
        ))}
        <li className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            <Link
              href="/guides/reduce-image-size-without-losing-quality"
              className="hover:text-blue-700 hover:underline dark:hover:text-blue-300"
            >
              How to reduce image size without losing quality
            </Link>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            The full workflow: format, quality settings, dimensions and exact
            KB targets for upload forms.
          </p>
        </li>
      </ul>
      <p className="mt-4 text-sm">
        <Link
          href="/guides"
          className="font-medium text-blue-700 hover:underline dark:text-blue-400"
        >
          Browse all image guides
        </Link>
      </p>
    </section>
  );
}
