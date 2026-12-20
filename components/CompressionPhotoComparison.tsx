import Image from "next/image";

const EXAMPLE_IMAGES = [
  { label: "Higher-quality JPG", src: "/images/guides/quality-example/high-quality.jpg", bytes: 335806, alt: "Terracotta mug on a woven cloth, with a leafy stem beside it" },
  { label: "Smaller JPG", src: "/images/guides/quality-example/under-100kb.jpg", bytes: 94026, alt: "The same terracotta mug and cloth encoded as a smaller JPG" },
] as const;

export default function CompressionPhotoComparison() {
  return (
    <figure className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">
      <figcaption className="mb-4">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100">The same photo, two file sizes</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Both JPGs are 1200 × 800. Compare the full frame, then look at the texture in the matching close-ups. These are measured sample files, not a sizing guarantee.
        </p>
      </figcaption>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {EXAMPLE_IMAGES.map(({ label, src, bytes, alt }) => (
          <div key={src} className="min-w-0">
            <p className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {label}
              <span className="block text-xs font-normal text-slate-600 dark:text-slate-300">{bytes.toLocaleString("en-US")} bytes</span>
            </p>
            {/* Serve these exact specimens so the visible JPGs match the measured byte counts. */}
            <Image src={src} alt={alt} width={1200} height={800} loading="lazy" unoptimized className="h-auto w-full rounded-lg" />
            <div className="relative mt-2 aspect-[3/2] overflow-hidden rounded-lg">
              <Image src={src} alt={`Matching detail crop: ${label.toLowerCase()}`} width={1200} height={800} loading="lazy" unoptimized className="h-auto w-full origin-[47%_83%] scale-[2.3]" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        Close-ups magnify the same area. The smaller file uses a lower JPEG quality setting and may lose fine detail even at identical dimensions.
      </p>
    </figure>
  );
}
