import Image from "next/image";
import Link from "next/link";
import { BRAND, SITE_URL, canonical } from "@/lib/site";

export default function BestFreeImageCompressorArticle({ title, description }: { title: string; description: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: "en",
    image: [canonical("/jpeg-quality-comparison.webp")],
    mainEntityOfPage: canonical("/guides/best-free-image-compressor"),
    publisher: { "@type": "Organization", name: BRAND, url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <p>{"The best free image compressor is the one that cuts a file down to the size your page actually needs, keeps the picture sharp at the width it will be displayed, and does it without a watermark, a daily quota, or a quiet upload of your photos to a server you cannot see. Quality and file handling come before speed and extra features."}</p>
      <p>{"Four tests separate a compressor worth keeping from one that costs you more time than it saves. They are quick to run and they do not depend on which tool you happen to open first."}</p>
      <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900">
        <Link href="/image-compressor" className="inline-flex rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white! no-underline! hover:bg-blue-800">
          Compress an image for free
        </Link>
        <span className="mt-2 block text-sm">Your image stays in your browser.</span>
      </aside>
      <figure className="my-6">
        <Image src="/jpeg-quality-comparison.webp" width={808} height={240} unoptimized alt="The same textile sample encoded as JPEG at quality 90 on the left and quality 45 on the right." className="w-full rounded-lg" />
        <figcaption className="mt-2 text-sm">JPEG quality 90 (left) and 45 (right) on the same illustrated textile sample.</figcaption>
      </figure>
      <h2>{"What separates the best free image compressor from a bad one"}</h2>
      <p>{"A free compressor passes when it keeps the image usable, tells you where your file goes, exports modern formats, and does not stop working after a handful of images. Failing any one of those four turns a free tool into a paid one in disguise, or into a risk you did not agree to."}</p>
      <p>{"Quality retention comes first because everything else is pointless without it. The compressor should let you set the quality level and show the result before you commit. File handling is second: the page should say, without hunting, whether the image is processed on your device or sent to a server, and when it is deleted. Format support decides whether you can serve WebP or AVIF at all. The last test is the cap."}</p>
      <div className="overflow-x-auto" role="region" aria-label="Compressor selection criteria" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Criterion</th><th scope="col">A pass looks like</th><th scope="col">A fail looks like</th></tr></thead>
          <tbody>
            <tr><td>Quality</td><td>Adjustable settings and crisp details</td><td>Blurred text or banded gradients</td></tr>
            <tr><td>Privacy</td><td>Clear processing and retention policy</td><td>Unclear upload or retention rules</td></tr>
            <tr><td>Formats</td><td>WebP or AVIF when your workflow needs them</td><td>Required format behind a paywall</td></tr>
            <tr><td>Limits</td><td>No watermark and enough capacity for your workload</td><td>A watermark or a restrictive quota</td></tr>
          </tbody>
        </table>
      </div>
      <p>{"A tool that passes all four rarely needs a premium plan for ordinary work. One that fails the second row is the one to walk away from, even if its output looks perfect. Test the quality settings on your own image once, at 100% zoom, before you trust the tool with anything else."}</p>
      <h2>{"Why a smaller file is not automatically a better file"}</h2>
      <p>{"A file shrinks for one of two reasons: the compressor threw detail away, or it packed the same detail more efficiently. The first is lossy compression and it can show damage. The second is lossless and it cannot, but it saves less. Neither is better on its own; the content decides."}</p>
      <p>{"Photographs tolerate lossy compression well because they already contain soft gradients and natural noise. Screenshots, tables and line art do not: sharp edges are exactly what lossy encoding handles worst. Logos sit in between, and usually belong in SVG or PNG so they stay crisp at any size."}</p>
      <p>{"Here is the trade-off on a real file. Take a product photo of a knitted scarf and export it twice, once at quality 90 and once at quality 45. At the width your page displays it, the two versions look nearly identical. Zoom to 100% and the second one has flattened the threads into blocks and turned the shadows into bands. Now resize the original to the display width first and export at quality 80: the knit texture survives and the file is still far lighter than the original. The order of the steps matters as much as the setting. That is the difference between a small file and a good one: reducing image size without losing quality means fixing the width first and choosing the quality second, never the other way round."}</p>
      <h2>{"Compressing in the browser without uploading your photos"}</h2>
      <p>{"The safety question hinges on whether the file leaves your device. Tools that run the encoder inside the browser never transmit the image, so there is nothing to store or leak. Tools that post the image to a server hold it on hardware you do not control, at least during processing, sometimes longer."}</p>
      <p>{"Both models can be legitimate. What is not acceptable is a tool that does the second while implying the first. Two checks settle it without reading marketing lines."}</p>
      <h3>{"How can you tell whether a tool processes files locally?"}</h3>
      <p>{"Open the browser's developer tools, switch to the network panel, and compress one image. A local tool shows no upload request. A second test needs no technical knowledge: load the page, disconnect from the internet, and try again. If compression still runs, the work happens on your machine. Upload limits point the same way, since a local tool is bounded by your device's memory, not a server quota."}</p>
      <h3>{"What should you check in a tool's privacy terms?"}</h3>
      <p>{"Look for five things and treat a missing one as an answer. Where is the file processed? How long is it kept, in hours or vague language? Are uploaded files used to train models? Which third-party services handle the data? Is there a date on the policy? A page answering all five does more than most; one answering none tells you something."}</p>
      <p>{"No outside party can certify a compressor as secure for you. You can verify where the work happens and read the retention clause before sending anything private, which is exactly what a browser-based online image compressor lets you test in under a minute."}</p>
      <h2>{"Matching the tool to the job: blogs, shops and email"}</h2>
      <p>{"The right output size follows the destination, not the original file. A blog image needs to look sharp inside the article column, a product photo needs enough pixels for zoom, and an email attachment needs to arrive without bouncing or burning through someone's data plan. Same photo, three different exports."}</p>
      <p>{"The table below gives practical starting points for each case. Treat them as budgets to aim at, then adjust once you see the image in place. [budgets]"}</p>
      <div className="overflow-x-auto" role="region" aria-label="Suggested image sizes" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Use case</th><th scope="col">Starting width</th><th scope="col">File size budget</th></tr></thead>
          <tbody>
            <tr><td>Blog post</td><td>1200 px</td><td>100–200 KB</td></tr>
            <tr><td>Product photo</td><td>1600–2000 px</td><td>150–300 KB</td></tr>
            <tr><td>Email attachment</td><td>1200 px</td><td>Under 500 KB each, under 10 MB total</td></tr>
          </tbody>
        </table>
      </div>
      <p>{"The gap between the blog and product rows is the zoom requirement, and the gap between email and everything else is that you cannot control the recipient's screen. Wider slots such as a hero banner still follow the blog row, because a wider container is still served from a single cached URL. A single workflow for resizing and compressing images usually covers all three once the width is decided first."}</p>
      <h2>{"Windows, Mac or phone: where free compression actually works"}</h2>
      <p>{"Compression behaves the same on every operating system because the encoder underneath is the same. What changes is the friction: desktop installs give you batch control, browser tools give you nothing to install, and phones give you the least control of the three."}</p>
      <p>{"On Windows, the built-in image tools export at reduced quality but offer no batch control, so free desktop utilities are the practical route for folders of images. On Mac, the built-in macOS image viewer and photo library export one file at a time at a chosen quality, which is fine for a handful and tedious for fifty. Browser tools sit outside this divide entirely and work identically on both."}</p>
      <p>{"Phones are where images quietly lose quality. Most messaging apps re-compress anything you send, so a photo shared through chat arrives at a fraction of what you exported, with settings you never chose. Send images as a file attachment or a link instead. Free tiers also deserve an honest look: many desktop \"free\" versions cap batch size or add an output badge, and browser tools limit by file count or file size rather than by features. A browser-based compressor sidesteps the operating-system question altogether."}</p>
      <h2>{"Five mistakes that make compressed images look worse"}</h2>
      <p>{"Most bad results come from the same five habits, and each one has a simple fix. They are listed below with the correction beside them."}</p>
      <ul>
        <li>{"Re-compressing a JPEG that is already compressed. Every lossy save discards more detail, so the damage compounds. Go back to the original export and compress once from there."}</li>
        <li>{"Shrinking the picture before you know what size it needs to be. A photo resized to 600 px cannot be brought back for a 1200 px layout. Decide the display width first, then resize a single time."}</li>
        <li>{"Chasing the smallest possible file. Past a certain point you pay in visible mush and save very little. Set a size budget per placement and stop when you reach it."}</li>
        <li>{"Saving flat logos and screenshots as JPEG. Sharp edges and text pick up halos and colour fringing. Use PNG, lossless WebP or SVG instead."}</li>
        <li>{"Shipping one large image to every screen. Phones download the desktop file at full cost. Export two or three widths and let the markup pick between them."}</li>
      </ul>
      <h2>{"A two-minute check before you upload any image"}</h2>
      <p>{"Running the same five steps every time removes most of the guesswork. The order matters, because each step narrows what the next one has to do."}</p>
      <ol>
        <li>{"Pick the format. Photo goes to WebP or JPEG, screenshot and text to PNG or lossless WebP, logo and icon to SVG."}</li>
        <li>{"Cap the dimensions. Set the width to the largest size the layout will show, doubled if high-density screens matter."}</li>
        <li>{"Set the quality. Start around 80 for photos, then drop in steps of five or ten and compare."}</li>
        <li>{"Inspect at 100%. Check text edges, gradients and skin tones, and look at the result on a phone screen as well."}</li>
        <li>{"Keep the original. Archive the untouched file, because every future export should start from it, not from the compressed copy."}</li>
      </ol>
      <h2>{"Frequently asked questions"}</h2>
      <p>{"The questions below come up most often when people compare free compressors, and each answer points back to the checks covered above."}</p>
      <h3>{"Does compressing an image lower its quality for good?"}</h3>
      <p>{"With lossy compression, yes. Discarded detail is gone, and recompressing the damaged file makes it worse. Lossless compression leaves pixels intact and only packs them more efficiently. Keep the original and export a fresh version for each new size."}</p>
      <h3>{"Is it safe to compress personal photos with a free online tool?"}</h3>
      <p>{"It depends on where the file is processed. A tool that encodes in your browser never uploads the image. A tool that uploads it stores it on a server, at least briefly. Read the retention clause, check whether uploads train models, and test whether the page works offline."}</p>
      <h3>{"Which format should I use: WebP, AVIF, JPEG or PNG?"}</h3>
      <p>{"Use WebP for photographs on the web, AVIF for the smallest file with a fallback, JPEG for maximum compatibility, and PNG for screenshots, text and flat graphics. SVG suits logos and icons that must stay sharp at any size."}</p>
      <h3>{"What file size should I aim for on a blog post or product photo?"}</h3>
      <p>{"A blog image around 1200 px wide usually lands under 200 KB, and a product photo at 1600–2000 px under 300 KB. What matters is that the image looks sharp at its displayed width."}</p>
      <h3>{"Can I compress the same photo more than once?"}</h3>
      <p>{"Yes, but each lossy pass strips more detail. Compress once from the original. For a second size, export from that original rather than re-compressing the first output."}</p>
      <h3>{"Are free compressors enough for large batches of images?"}</h3>
      <p>{"For ten or twenty files, browser tools handle the job. For hundreds of images, a free tier with a daily cap will stall you."}</p>
      <h2>{"Conclusion"}</h2>
      <p>{"The best free image compressor is not the one with the longest feature list or the fastest upload, but the one whose output you can trust at the size you need and whose handling of your files you can verify. Check the result at 100%, find out whether the file leaves your device, confirm WebP support, and walk away from anything that stamps a watermark or stops after a handful of images. Then match the export to its destination, keep the original untouched, and compress once from it."}</p>
      <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900">
        <Link href="/image-compressor" className="inline-flex rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white! no-underline! hover:bg-blue-800">
          Compress an image for free
        </Link>
        <span className="mt-2 block text-sm">Your image stays in your browser.</span>
      </aside>
      <h2>Related guides</h2>
      <ul>
        <li><Link href="/guides/image-compression-quality-settings">Image compression quality settings</Link></li>
        <li><Link href="/guides/reduce-image-size-without-losing-quality">Reduce image size without losing quality</Link></li>
      </ul>
    </>
  );
}
