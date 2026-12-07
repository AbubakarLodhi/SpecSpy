import Image from "next/image";
import type { DeviceImage } from "@/data/types";

/**
 * The featured device's official press photo, floating and slowly turning in 3D
 * (see .hero-device in globals.css). Used in the homepage hero.
 */
export function HeroDevice({ image, brand, name, chip }: { image: DeviceImage; brand: string; name: string; chip: string }) {
  return (
    <div className="hero-stage relative grid place-items-center py-4" aria-hidden>
      <div className="phone-glow absolute inset-x-6 top-1/2 h-40 -translate-y-1/2 rounded-full bg-accent/50 blur-3xl" />
      <div className="hero-device relative w-[280px] lg:w-[340px]">
        <div className="relative overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-white/20">
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            sizes="(max-width: 1024px) 280px, 340px"
            className="block h-auto w-full"
            priority
          />
          <span className="hero-shine pointer-events-none absolute inset-0" />
        </div>
        <div className="hero-tag absolute -bottom-4 left-4 rounded-md bg-white px-3 py-1.5 text-left shadow-lg">
          <p className="text-[9px] font-bold uppercase tracking-widest text-accent">{brand}</p>
          <p className="font-heading text-sm font-bold leading-tight text-navy">{name}</p>
          <p className="text-[10px] text-gray-500">{chip}</p>
        </div>
      </div>
    </div>
  );
}
