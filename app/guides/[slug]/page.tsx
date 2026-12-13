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
    {slug === "best-free-image-compressor" && <section>
      <h2>Which free compressor should you use?</h2>
      <p>We make PixelShrink. These picks compare the controls each tool gives you. File sizes depend on your original, so there is no universal winner for the smallest download.</p>
      <h3>PixelShrink for application forms and private images</h3>
      <p>If a portal rejects a photo over 100 KB, guessing a quality percentage can take several tries. Open the <Link href="/compress-image-to-100kb">100 KB compressor</Link> or set your own target in the <Link href="/image-compressor">image compressor</Link>. Processing stays on your device. You can also select up to ten images and download a ZIP.</p>
      <p>A tight limit can make lettering hard to read. Check the saved dimensions too, especially if the form specifies an exact width and height.</p>
      <h3>Squoosh for a single photo you want to fine-tune</h3>
      <p>For a large header photo, open <a href="https://squoosh.app/">Squoosh</a> and compare the original with the preview. Move the divider across a tricky area, such as hair against a bright sky. Adjust the quality until you can just see a change, then move it back a little. Squoosh also processes images locally.</p>
      <h3>TinyPNG for quick automatic compression</h3>
      <p>For a folder of public product images, try <a href="https://tinypng.com/">TinyPNG</a> if you want the tool to choose compression settings for you. Check the current free upload limits before starting a large batch. If a store requires every file to fit a specific byte limit, check each download separately.</p>
      <h2>How to compare two downloads fairly</h2>
      <ol>
        <li>Start both tools with the same original. Keep the pixel dimensions and output format identical so you can isolate the effect of compression.</li>
        <li>Compare files at roughly the same byte size. A quality setting of 80 can produce very different results across encoders.</li>
        <li>Check the image where people will see it. For a screenshot, read the smallest label. For a transparent logo, try it on both light and dark backgrounds to catch pale outlines.</li>
      </ol>
      <p>If both versions look equally good and meet the requirements, keep the smaller one. If both look poor, check whether you can <Link href="/resize-image">reduce the dimensions</Link> or <Link href="/guides/choose-image-format">switch formats</Link> before lowering quality again.</p>
    </section>}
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
    <ArticleAccordion title="Practical example and workflow"><h2>Practical example</h2><p>{guide.example}</p>
    <h2>Workflow and checks</h2><p>{guide.workflow}</p>
    <p><Link href={guide.tool}>Open the matching image tool</Link></p>
    <h2>Before submitting your image</h2><p>Open the downloaded file and confirm its format, dimensions and byte size. Inspect small text and edges at full size. Keep the original so another export does not require recompressing a lossy copy.</p>
    {ARTICLE_NOTES[guide.tool]?.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</ArticleAccordion>
    <h2>Related guides</h2><ul>{GUIDES.filter((item) => item.slug !== slug && item.tool.includes("convert") === guide.tool.includes("convert")).map((item) => <li key={item.slug}><Link href={`/guides/${item.slug}`}>{item.title}</Link></li>)}</ul>
    {["jpg-to-webp-for-websites", "choose-image-format", "image-compression-quality-settings"].includes(slug) && <FirstFoldPromo />}
  </article>;
}
