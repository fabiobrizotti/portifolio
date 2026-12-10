/**
 * Radial ambient glow used behind page content.
 * Purely decorative: hidden from assistive technology and pointer events.
 */
export const AmbientLighting = () => (
  <div
    aria-hidden="true"
    className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-card/10 blur-[120px] pointer-events-none rounded-full"
  />
);
