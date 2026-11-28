import { ARTICLE_NOTES } from "@/lib/article-notes";
import ArticleAccordion from "@/components/ArticleAccordion";
import FirstFoldPromo from "@/components/FirstFoldPromo";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES } from "@/lib/guides";
import { buildMetadata } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();
  return buildMetadata({ title: guide.title, description: guide.intro, path: `/guides/${slug}` });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();
  return <article className="guide mx-auto max-w-3xl px-4 py-12">
    <Breadcrumbs items={[{ label: "Guides", href: "/guides" }, { label: guide.title }]} />
    <h1>{guide.title}</h1><p>{guide.intro}</p>
    {slug === "reduce-image-resolution" && <section>
      <h2>Pixels, file size and print resolution</h2>
      <p>Width and height describe the pixel grid. KB or MB describe the encoded file size. DPI or PPI describes how those pixels map to a physical print size; changing a print-density label alone does not add image detail. Check whether your destination specifies pixels, a file-size limit, or a print size.</p>
      <h2>How to reduce pixel size without stretching</h2>
      <ol><li>Choose the maximum width and height the destination needs.</li><li>Use the <Link href="/resize-image">image resizer</Link> with aspect ratio locked and enter one dimension.</li><li>For a different shape, <Link href="/crop-image">crop the image</Link> first, then resize it.</li><li>Download and inspect the result. If it is still too large in KB, use the <Link href="/compress-image">resize and compress tool</Link> and check both requirements again.</li></ol>
      <p>Keep the original. Smaller dimensions remove pixels even when the result looks unchanged at a smaller display size. Text and fine details deserve a close check before submission.</p>
    </section>}
    <ArticleAccordion title="Practical example and workflow"><h2>Practical example</h2><p>{guide.example}</p>
    <h2>Workflow and checks</h2><p>{guide.workflow}</p>
    <p><Link href={guide.tool}>Open the matching image tool</Link></p>
    <h2>Before submitting your image</h2><p>Open the downloaded file and confirm its format, dimensions and byte size. Inspect small text and edges at full size. Keep the original so another export does not require recompressing a lossy copy.</p>
    {ARTICLE_NOTES[guide.tool]?.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</ArticleAccordion>
    <h2>Related guides</h2><ul>{GUIDES.filter((item) => item.slug !== slug && item.tool.includes("convert") === guide.tool.includes("convert")).map((item) => <li key={item.slug}><Link href={`/guides/${item.slug}`}>{item.title}</Link></li>)}</ul>
    {["jpg-to-webp-for-websites", "choose-image-format", "image-compression-quality-settings"].includes(slug) && <FirstFoldPromo />}
  </article>;
}
