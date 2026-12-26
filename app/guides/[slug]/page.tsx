import BestFreeImageCompressorArticle from "@/components/BestFreeImageCompressorArticle";
import { ARTICLE_NOTES } from "@/lib/article-notes";
import FirstFoldPromo from "@/components/FirstFoldPromo";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES } from "@/lib/guides";
import { BRAND, SITE_URL, buildMetadata, canonical } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();
  return buildMetadata({ title: guide.title, description: guide.description, path: `/guides/${slug}` });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();
  const related = [
    ...GUIDES.filter((item) => item.slug !== slug && item.tool === guide.tool),
    ...GUIDES.filter((item) => item.slug !== slug && item.tool !== guide.tool),
  ].slice(0, 4);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    inLanguage: "en",
    dateModified: "2026-12-26",
    mainEntityOfPage: canonical(`/guides/${slug}`),
    author: { "@type": "Organization", name: BRAND, url: SITE_URL },
    publisher: { "@type": "Organization", name: BRAND, url: SITE_URL, logo: { "@type": "ImageObject", url: canonical("/icon.png") } },
  };
  return <article className="guide mx-auto max-w-3xl px-4 py-12">
    <Breadcrumbs items={[{ label: "Guides", href: "/guides" }, { label: guide.title }]} />
    {slug !== "best-free-image-compressor" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />}
    <h1>{guide.title}</h1>
    {slug === "best-free-image-compressor" ? (
      <BestFreeImageCompressorArticle title={guide.title} description={guide.description} />
    ) : <>
    <p>{guide.intro}</p>
    <p><Link href={guide.tool}>Open the matching free tool — it runs in your browser, no uploads</Link></p>
    {slug === "reduce-image-resolution" && <section>
      <h2>Pixels, file size and print resolution</h2>
      <p>Width and height describe the pixel grid. KB or MB describe the encoded file size. DPI or PPI describes how those pixels map to a physical print size; changing a print-density label alone does not add image detail. Check whether your destination specifies pixels, a file-size limit, or a print size.</p>
      <h2>How to reduce pixel size without stretching</h2>
      <ol><li>Choose the maximum width and height the destination needs.</li><li>Use the <Link href="/resize-image">image resizer</Link> with aspect ratio locked and enter one dimension.</li><li>For a different shape, <Link href="/crop-image">crop the image</Link> first, then resize it.</li><li>Download and inspect the result. If it is still too large in KB, use the <Link href="/compress-image">resize and compress tool</Link> and check both requirements again.</li></ol>
      <p>Keep the original. Smaller dimensions remove pixels even when the result looks unchanged at a smaller display size. Text and fine details deserve a close check before submission.</p>
      <h2>Calculate the new dimensions</h2>
      <p>To preserve proportions, multiply both dimensions by the same factor. For example, reducing a 4000 × 3000 image to 1600 pixels wide uses a factor of 1600 ÷ 4000 = 0.4. The corresponding height is 3000 × 0.4 = 1200 pixels, so the result is 1600 × 1200. With aspect ratio locked, the resizer calculates the second dimension for you.</p>
      <p>If a destination specifies maximum dimensions of 1600 × 900, a 4:3 image cannot fill that rectangle without cropping. To fit the whole image inside it, use 1200 × 900. To fill the rectangle instead, crop to 16:9 first and then resize to 1600 × 900.</p>
      <h2>What if the file is still too large?</h2>
      <p>Fewer pixels often help, but they do not guarantee a particular file size. Image detail, format and compression settings also affect the result. If the dimensions already meet the requirement, try a lower JPEG or WebP quality setting and check the downloaded file. For a strict upload cap, use a <Link href="/compress-image-to-50kb">50KB target</Link> or another appropriate limit, then verify that the output still meets any minimum dimension and readability requirements.</p>
      <h2>Can you reduce resolution without losing quality?</h2>
      <p>Downscaling permanently discards pixels, but the difference may be hard to see at the intended display size. Compare the original and the result at that size, and inspect important text and faces. Keep the full-resolution original for printing, future crops or larger displays.</p>
    </section>}
    <section><h2>Practical example</h2><p>{guide.example}</p>
    <h2>Workflow and checks</h2><p>{guide.workflow}</p>
    <p><Link href={guide.tool}>Open the matching image tool</Link></p>
    <h2>Before submitting your image</h2><p>Open the downloaded file and confirm its format, dimensions and byte size. Inspect small text and edges at full size. Keep the original so another export does not require recompressing a lossy copy.</p>
    {ARTICLE_NOTES[guide.tool]?.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</section>
    <h2>Related guides</h2><ul>
      <li><Link href="/guides/reduce-image-size-without-losing-quality">How to reduce image size without losing quality</Link></li>
      {related.map((item) => <li key={item.slug}><Link href={`/guides/${item.slug}`}>{item.title}</Link></li>)}
    </ul>
    {["jpg-to-webp-for-websites", "choose-image-format", "image-compression-quality-settings"].includes(slug) && <FirstFoldPromo />}
    </>}
  </article>;
}
