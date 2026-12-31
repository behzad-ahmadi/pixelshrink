import PageArticles from "@/components/PageArticles";
import type { Metadata } from "next";
import Converter from "@/components/Converter";
import { Breadcrumbs, Faq, RelatedLinks } from "@/components/page-bits";
import { CONVERT_PAIRS, TOOLS, buildMetadata, canonical } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "AVIF to JPG Converter — Free, Private, No Upload",
  description:
    "Convert AVIF to JPG free in your browser. No uploads, no signup — turn AVIF images into universal JPEGs that open everywhere.",
  path: "/convert/avif-to-jpg",
});

const FAQS = [
  {
    question: "Why convert AVIF to JPG?",
    answer:
      "AVIF is efficient, but support is still uneven: older photo editors, office software, print shops, and many upload forms cannot open .avif files. JPG opens everywhere, so converting is the fastest way to share an AVIF image with anyone.",
  },
  {
    question: "How does this AVIF to JPG converter work?",
    answer:
      "Your browser decodes the AVIF file on your device, then re-encodes it as JPEG through the canvas at your chosen quality. Nothing is uploaded — the whole conversion runs locally in your tab, and re-encoding strips EXIF and other metadata automatically.",
  },
  {
    question: "Will I lose quality converting AVIF to JPG?",
    answer:
      "Both formats are lossy, so re-encoding can soften fine detail slightly. At 90% quality or above the difference is invisible for normal viewing. Keep the original AVIF as your master if you plan to edit further, and convert copies for sharing.",
  },
  {
    question: "What happens to transparency and animation in my AVIF?",
    answer:
      "JPEG cannot store transparency, so transparent areas are flattened onto a white background. Animated AVIF files export as a still image. If you need to keep transparency, convert to PNG instead using the general converter.",
  },
  {
    question: "Can I convert multiple AVIF files at once?",
    answer:
      "Yes — drop up to 10 AVIF files (50MB each) into the tool above. They convert one after another on your device, each download keeps its original filename with a .jpg extension, and with 2 or more done a Download-all-as-ZIP button appears.",
  },
  {
    question: "Is my AVIF image uploaded anywhere?",
    answer:
      "No. Decoding and encoding both run locally in your browser. No account, no watermark, and no server queue — your files never leave your device.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "AVIF to JPG Converter — PixelShrink",
  url: canonical("/convert/avif-to-jpg"),
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "Free in-browser AVIF to JPG converter. Universally compatible JPEGs with private on-device conversion, no uploads.",
};

export default function AvifToJpgPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Convert Image", href: "/convert-image" },
          { label: "AVIF to JPG" },
        ]}
      />
      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
          AVIF to JPG converter
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Convert AVIF images to JPG files that open in every app, inbox, and
          upload form. Drop in your .avif, pick a quality level, and download
          a universal .jpg — converted privately on your device, with no
          uploads and no account.
        </p>
      </header>

      <div className="mt-8">
        <Converter
          fromLabel="AVIF"
          outputs={["image/jpeg"]}
          accept=".avif,image/avif,image/*"
          defaultQuality={90}
          heading="Convert AVIF to JPG"
          subheading="Transparent areas flatten onto white. Quality 90% is visually lossless for most images."
        />
      </div>

      <section aria-labelledby="why-heading" className="mt-12">
        <h2
          id="why-heading"
          className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100"
        >
          When to convert AVIF to JPG
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "Apps that cannot open AVIF",
              text: "Many photo editors, document tools, and older operating systems still reject .avif files. A JPG copy opens without installing anything.",
            },
            {
              title: "Upload forms that reject AVIF",
              text: "Job applications, exam portals, and government sites often accept only JPG or PNG. Convert first instead of hitting an error at submit time.",
            },
            {
              title: "Printing and photo books",
              text: "Print shops and kiosks expect JPG or PNG. A 90–95% quality JPG keeps prints sharp while staying compact.",
            },
            {
              title: "Sharing with anyone",
              text: "JPG previews reliably in email, chat apps, and office documents — no 'file not supported' surprises for the person receiving it.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:bg-slate-900 dark:border-slate-700"
            >
              <p className="font-semibold text-slate-900 dark:text-slate-100">{c.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="mt-12">
        <h2
          id="steps-heading"
          className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100"
        >
          How to convert AVIF to JPG
        </h2>
        <ol className="mt-4 space-y-3">
          {[
            "Choose your .avif file using the converter above (drag & drop or browse) — up to 10 files at once.",
            "Keep quality at 90% for sharing, or raise it to 95% for printing.",
            "Press Convert, then download your .jpg — or grab the whole batch as a ZIP.",
          ].map((step, i) => (
            <li key={step} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white dark:bg-blue-500">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="compat-heading" className="mt-12">
        <h2
          id="compat-heading"
          className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100"
        >
          AVIF is great — until you need to share it
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          AVIF compresses photos efficiently and modern browsers display it
          well, which is why more websites serve it. The trouble starts when
          the file leaves the browser: desktop editors, office suites, print
          services, and upload portals frequently cannot read AVIF yet, and
          the person you sent it to sees a broken attachment. The practical
          rule is to keep AVIF for assets you control and convert to JPG the
          moment an image heads toward someone else&apos;s system. Conversion
          here happens entirely on your device, so even sensitive images stay
          private, and metadata such as EXIF location data is stripped from
          the JPG automatically.
        </p>
      </section>

      <PageArticles path="/convert/avif-to-jpg" />
      <Faq items={FAQS} />
      <RelatedLinks
        links={[
          ...CONVERT_PAIRS.filter((p) => p.href !== "/convert/avif-to-jpg"),
          ...TOOLS.filter((t) =>
            ["/compress-image", "/resize-image", "/compress-image-to-100kb"].includes(t.href),
          ),
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
    </div>
  );
}
