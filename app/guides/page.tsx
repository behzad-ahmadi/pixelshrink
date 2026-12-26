import ArticleAccordion from "@/components/ArticleAccordion";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { GUIDES } from "@/lib/guides";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({ title: "Image Compression & Editing Guides", description: "Practical guides to compress, resize, crop and convert images: quality settings, KB upload limits, aspect ratios and JPG, PNG and WebP formats.", path: "/guides" });

export default function GuidesPage() {
  return <div className="guide mx-auto max-w-4xl px-4 py-12">
    <Breadcrumbs items={[{ label: "Guides" }]} />
    <h1>Image compression and editing guides</h1>
    <p>Choose a workflow for your image format, pixel dimensions or upload limit. Start with the <Link href="/guides/reduce-image-size-without-losing-quality">guide to reducing image size without losing quality</Link>, or compare tools in <Link href="/guides/best-free-image-compressor">how to choose a free image compressor</Link>.</p>
    <div className="grid gap-4">
      <ArticleAccordion title="Where should you start with an image that will not upload?" id="image-upload-troubleshooting">
        <p>An error that says &ldquo;file too large&rdquo; usually points to bytes, while a request for width and height points to pixels. Check both before editing.</p>
        <ul>
          <li>If the shape is wrong, <Link href="/guides/crop-image-aspect-ratio">crop to the required aspect ratio</Link>.</li>
          <li>If the dimensions are too large, <Link href="/guides/resize-image-without-stretching">resize without stretching</Link>.</li>
          <li>For a pixel limit, learn <Link href="/guides/reduce-image-resolution">how to reduce image resolution</Link> and calculate proportional dimensions.</li>
          <li>If the file still exceeds the limit, <Link href="/guides/resize-and-compress-images">compress the finished image</Link>.</li>
          <li>If the file will not open or its format is rejected, <Link href="/guides/choose-image-format">choose a compatible format</Link> before converting.</li>
        </ul>
        <p>Keep the original and check the downloaded copy before you submit it. You do not need to use every tool for every picture.</p>
      </ArticleAccordion>
    <h2>All guides</h2>
    <ul className="grid gap-4 sm:grid-cols-2">
      {GUIDES.map((guide) => (
        <li key={guide.slug} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <p className="font-semibold"><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{guide.description}</p>
          <p className="mt-3 text-sm"><Link href={guide.tool}>Try the matching image tool</Link></p>
        </li>
      ))}
    </ul>
    </div>
  </div>;
}
