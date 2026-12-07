import { brandGradient } from "./Cover";

/**
 * A pure-CSS 3D phone that slowly turns and floats (see .phone-3d in globals.css).
 * The front shows a mini spec screen; the back shows a camera bump.
 */
export function Phone3D({
  brand,
  name,
  lines,
  width = 150,
}: {
  brand: string;
  name: string;
  lines: string[];
  width?: number;
}) {
  const height = Math.round(width * 2.05);
  return (
    <div className="phone-stage relative grid place-items-center" style={{ width: width + 60, height: height + 40 }} aria-hidden>
      <div className="phone-glow absolute w-40 h-40 rounded-full bg-accent/50 blur-3xl" />
      <div className="phone-3d" style={{ width, height, ["--half-w" as string]: `${width / 2}px` }}>
        {/* Front: screen */}
        <div className="face bg-[#0d0d18] p-[6px] shadow-2xl">
          <div className="relative h-full w-full rounded-[1.25rem] overflow-hidden" style={{ background: brandGradient(brand) }}>
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-full bg-black/80" />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-cover">
              <p className="text-[9px] font-bold uppercase tracking-widest text-white/70">{brand}</p>
              <p className="text-white font-bold text-sm leading-tight">{name}</p>
              <ul className="mt-1.5 space-y-0.5">
                {lines.map((l) => (
                  <li key={l} className="text-[9px] text-white/85 leading-tight">• {l}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Back: camera bump */}
        <div className="face back p-[6px]" style={{ background: brandGradient(brand) }}>
          <div className="absolute top-4 left-4 w-[46%] aspect-square rounded-2xl bg-black/35 backdrop-blur grid grid-cols-2 gap-1.5 p-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="rounded-full bg-[#111] ring-2 ring-white/20" />
            ))}
            <span className="m-auto w-2.5 h-2.5 rounded-full bg-amber-100/80" />
          </div>
        </div>
        {/* Sides give it thickness while turning */}
        <div className="edge" />
        <div className="edge left" />
      </div>
    </div>
  );
}
