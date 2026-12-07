/**
 * A real-looking 3D model of the closed Apple iPhone Duo, built in CSS 3D.
 * Textures are cut from Apple's official product photos (apple.com/iphone-duo):
 * the cover screen, the camera bar and the Apple logo. The body has real thickness,
 * rounded titanium sides, the hinge spine on the left and the top/side buttons.
 * See .duo-* rules in globals.css.
 */
const W = 200; // width in px
const H = Math.round((W * 540) / 372); // matches the real cover screen ratio
const T = 22; // thickness when closed
const SLICES = 12;

export function IPhoneDuo3D() {
  const vars = { "--w": `${W}px`, "--h": `${H}px`, "--t": `${T}px` } as React.CSSProperties;
  return (
    <div className="duo-stage relative grid place-items-center" style={{ width: W + 140, height: H + 90 }} aria-hidden>
      <div className="phone-glow absolute h-48 w-48 rounded-full bg-accent/45 blur-3xl" />
      <div className="duo-shadow absolute bottom-2 h-5 w-40 rounded-[50%] bg-black/50 blur-md" />
      <div className="duo-float" style={vars}>
        <div className="duo">
          {/* Solid body: stacked rounded slices give it real, rounded thickness */}
          {Array.from({ length: SLICES }, (_, i) => (
            <div
              key={i}
              className="duo-slice"
              style={{ transform: `translateZ(${-T / 2 + 1 + (i * (T - 2)) / (SLICES - 1)}px)` }}
            />
          ))}

          {/* Flat side strips fill the straight runs between the corners */}
          <div className="duo-side duo-hinge" />
          <div className="duo-side duo-right">
            <span className="duo-btn" style={{ top: "30%", height: "14%" }} />
          </div>
          <div className="duo-cap duo-top">
            <span className="duo-btn-top" style={{ left: "47%" }} />
            <span className="duo-btn-top" style={{ left: "63%" }} />
          </div>
          <div className="duo-cap duo-bottom" />

          {/* Front: the real cover screen */}
          <div className="duo-face duo-front">
            <span className="duo-glare" />
          </div>

          {/* Back: real camera bar and Apple logo on the matte white back */}
          <div className="duo-face duo-back">
            <span className="duo-camera" />
            <span className="duo-logo" />
          </div>
        </div>
      </div>
    </div>
  );
}
