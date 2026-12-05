import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { ProductPhoto } from "@/lib/products";

// Server component: checks /public at render time (build time for static pages),
// so a photo appears once its file is added and redeployed.
function exists(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

const isDev = process.env.NODE_ENV === "development";

/**
 * Alternating photo + caption rows for a product page. Photos whose files are
 * missing are hidden in production and shown as labeled slots in development.
 */
export default function ProductGallery({
  photos,
  eyebrow,
  heading,
  intro,
}: {
  photos: ProductPhoto[];
  eyebrow?: string;
  heading: string;
  intro?: string;
}) {
  const shown = photos
    .map((photo) => ({ ...photo, ready: exists(photo.src) }))
    .filter((photo) => photo.ready || isDev);

  if (shown.length === 0) return null;

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="display-lg mt-3">{heading}</h2>
          {intro && <p className="mt-4 text-lg text-body-mid">{intro}</p>}
        </div>

        <div className="mt-16 space-y-16 md:space-y-24">
          {shown.map((photo, index) => (
            <div key={photo.src} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-4 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <h3 className="display-sm">{photo.title}</h3>
                <p className="mt-3 leading-relaxed text-body">{photo.caption}</p>
              </div>
              <div className={`lg:col-span-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                {photo.ready ? (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="mx-auto h-auto max-h-[720px] w-auto max-w-full rounded-lg border border-hairline"
                  />
                ) : (
                  <div style={{ aspectRatio: `${photo.width} / ${photo.height}` }} className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-hairline bg-surface p-6 text-center">
                    <p className="eyebrow-sm">Photo slot (dev only)</p>
                    <p className="font-mono text-sm text-body-mid">public{photo.src}</p>
                    <p className="max-w-sm text-sm text-mute">{photo.alt}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
