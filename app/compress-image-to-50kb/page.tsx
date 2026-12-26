import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Compressor from "@/components/Compressor";
import Faq from "@/components/Faq";
import ToolShell from "@/components/ToolShell";
import { buildMetadata, canonical } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Compress Image to 50KB — Photo & ID Uploads",
  description:
    "Hit a 50KB upload limit for resumes, ID proofs & signatures. Free exact-size compression that runs privately in-browser.",
  path: "/compress-image-to-50kb",
});

const FAQS = [
  {
    question: "What kinds of uploads require 50KB?",
    answer:
      "Some job portals and application forms set a 50KB limit for photos or signatures. The tool tries to fit that budget; inspect its result and file size, and check that the destination also accepts the format and dimensions.",
  },
  {
    question: "How does the exact 50KB targeting work?",
    answer:
      "The engine binary searches JPEG/WebP encoder quality across seven rounds to find the highest quality whose output fits in 51,200 bytes. Only if the lowest usable quality still overflows does it scale dimensions down in 12% steps and search again. Most photos hit 50KB at full resolution with quality to spare.",
  },
  {
    question: "Will my resume photo still look professional at 50KB?",
    answer:
      "A well-lit portrait with a simple background can work, but quality depends on the image and the required dimensions. Check the face and fine details in the downloaded file at its intended size.",
  },
  {
    question: "JPEG, PNG, or WebP for job portals?",
    answer:
      "Check the portal's accepted formats first. JPEG is widely supported for photographs; WebP or PNG may be accepted by some destinations. Changing an extension alone does not convert the file.",
  },
  {
    question: "Can I compress a scanned PDF or document photo to 50KB?",
    answer:
      "Yes — photograph or export the page as an image, crop tightly to the document edges so no desk or background wastes bytes, then run the 50KB target. For text documents, keep contrast high and avoid shadows; JPEG artifacts attack small text first, so inspect the fine print at full zoom before submitting.",
  },
  {
    question: "Do my files get uploaded anywhere?",
    answer:
      "No. Decoding, compression, and re-encoding all run locally in your browser tab. Your resume photo and ID scans never travel over the network, and the output is stripped of EXIF metadata like GPS coordinates — safer to share than the original.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Compress Image to 50KB — PixelShrink",
  url: canonical("/compress-image-to-50kb"),
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "Free in-browser image compressor with a 50KB target for photos, ID images, and signatures.",
};

export default function CompressTo50KBPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6">
        <Breadcrumbs items={[{ label: "Compress Image", href: "/image-compressor" }, { label: "Compress to 50KB" }]} />
      </div>
      <ToolShell
        title="Compress Image to 50KB"
        intro="Hit a 50KB upload limit for resumes, ID proofs, and signatures. Choose an accepted format, then check the result and file size — free and private."
        relatedExclude="/compress-image-to-50kb"
        guide={
          <>
            <h2>How to convert a photo to under 50KB</h2>
            <ol><li>Choose an image and check the upload form&apos;s format and pixel requirements.</li><li>Use the preset 50KB target and select an accepted output format.</li><li>Process and download the result, then check its size and readability. If the form requires less than 50KB or a different definition of KB, leave a margin using the <Link href="/compress-image">custom target tool</Link>.</li></ol>
            <p>The tool reduces file size; it does not guarantee an exact minimum size or increase a smaller file to 50KB. For fixed pixel requirements, check the output dimensions as well.</p>
            <h2>Keep a 50KB photo or document readable</h2>
            <p>Start with a clear original. Crop unnecessary background without removing required document edges, and use the dimensions and format specified by the destination. A detailed scan or small text may lose legibility at a tight file-size limit. Inspect the downloaded image at full size, especially names, numbers and signatures, and keep the original.</p>
            <h2>If the upload is rejected</h2>
            <p>Check the actual file size, accepted format and pixel dimensions. Some forms require a minimum as well as a maximum size or interpret KB differently. If the limit is strict, aim below it. A PDF is a different file type: this tool works with images, so follow the portal&apos;s instructions if a PDF is required.</p>
            <p>
              Need a different limit? Open <Link href="/compress-image">resize and compress image online free</Link>{" "}
              to choose your own file-size budget and optional width and height in one run. Keep the
              aspect ratio locked to preserve proportions, and verify the final dimensions and target
              status after processing.
            </p>
          </>
        }
        faq={<Faq items={FAQS} />}
      >
        <Compressor defaultMode="target" defaultTargetKB={50} lockTargetKB />
      </ToolShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
    </>
  );
}
