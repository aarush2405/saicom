import Image from "next/image";
import Link from "next/link";
import { cutOut, getProduct } from "@/content/catalogue";
import "./products.css";

/**
 * Where each thing stands, in percent of the display. `left` and `width` are
 * across; `top` hangs from a point, `bottom` stands on one.
 */
const PLACES: { slug: string; left: number; width: number; top?: number; bottom?: number }[] = [
  { slug: "speed-dome-camera", left: 40, width: 11, top: 2.6 },
  { slug: "bullet-camera", left: 76, width: 21, top: 8 },
  { slug: "fire-alarm-system-addressable-type", left: 58, width: 11, top: 10 },
  { slug: "face-door-lock", left: 17.6, width: 9.5, top: 38 },
  { slug: "wi-fi-face-time-attendance-cum-access-control-systems", left: 37, width: 16, bottom: 48 },
  { slug: "touch-screen-ip-apartment-intercom-solution", left: 56.5, width: 16, bottom: 48 },
  { slug: "lcd-projector", left: 76, width: 19, bottom: 48 },
  { slug: "fire-dry-powder-extinguisher", left: 28.5, width: 8.5, bottom: 7 },
  { slug: "boom-barrier-manual-automatic", left: 40, width: 20, bottom: 7 },
  { slug: "tripod-turnstile", left: 61.5, width: 20, bottom: 6 },
  { slug: "robust-a3-device-copier", left: 84.5, width: 12.5, bottom: 7 },
];

/** A stretch of shop wall with real products on it. Each one opens its page. */
export function ShopDisplay() {
  return (
    <div className="display relative aspect-6/5 w-full overflow-hidden rounded-card bg-[#cdd5ea]">
      <span className="absolute inset-x-0 top-0 h-[2.6%] bg-navy" aria-hidden />
      <span className="absolute inset-x-0 bottom-0 h-[10%] bg-[#b3bedb]" aria-hidden />
      <span className="absolute bottom-[10%] left-[4%] top-[17%] w-[22%] border-4 border-b-0 border-navy bg-[#dde3f2]" aria-hidden />
      <span className="absolute bottom-[45.5%] left-[33%] right-[2.5%] h-[2.5%] bg-navy" aria-hidden />
      <ul>
        {PLACES.map(({ slug, left, width, top, bottom }, index) => {
          const product = getProduct(slug);
          const photo = cutOut(slug);
          if (!product || !photo) return null;
          return (
            <li
              key={slug}
              className="display-item absolute"
              style={{
                left: `${left}%`,
                width: `${width}%`,
                top: top === undefined ? undefined : `${top}%`,
                bottom: bottom === undefined ? undefined : `${bottom}%`,
                animationDelay: `${index * 45}ms`,
              }}
            >
              <Link href={`/products/${slug}`} className="display-link block">
                <Image src={photo.src} alt="" width={photo.width} height={photo.height} priority className="h-auto w-full" />
                <span className="display-name" data-side={left > 70 ? "left" : left < 25 ? "right" : undefined}>
                  {product.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
