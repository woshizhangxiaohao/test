type Props = {
  className?: string;
};

/**
 * 5×5 pixel-grid right arrow. Each "pixel" is 2×2 SVG units.
 * Single-row shaft keeps the silhouette light next to body text.
 * Rendered with `crispEdges` so the blocks stay sharp at every zoom level.
 * Uses `currentColor` so it follows the parent button's text color.
 *
 * Slides 4px to the right when its parent (must carry the `group` class)
 * is hovered. Disabled under `prefers-reduced-motion`.
 */
export function PixelArrow({ className = "h-[14px] w-[14px]" }: Props) {
  return (
    <svg
      viewBox="0 0 10 10"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`inline-block shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 ${className}`}
    >
      {/* upper chevron: row 0 col 2, row 1 col 3 */}
      <rect x="4" y="0" width="2" height="2" />
      <rect x="6" y="2" width="2" height="2" />
      {/* shaft + tip: row 2, cols 0-4 */}
      <rect x="0" y="4" width="10" height="2" />
      {/* lower chevron: row 3 col 3, row 4 col 2 */}
      <rect x="6" y="6" width="2" height="2" />
      <rect x="4" y="8" width="2" height="2" />
    </svg>
  );
}
