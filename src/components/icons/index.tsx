import type { SVGProps } from "react";

// Each icon has a soft "tint" shape and a crisp "line" drawing on a 24x24 grid.
// The signature is the cut top-right corner, like a folded page.
const icons = {
  dashboard: { tint: "M4 4h7v9H4zM14 11h4l2 2v7h-6z", line: "M4 4h7v9H4zM4 16h7v4H4zM14 4h6v4h-6zM14 11h4l2 2v7h-6z" },
  property: { tint: "M5 8h9l3 3v10H5z", line: "M3 21h18M5 21V4h10l4 4v13M9 9h2M9 13h2M14 13h1M10 21v-4h4v4" },
  unit: { tint: "M7 5h8l2 2v14H7z", line: "M4 21h16M6 21V3h9l3 3v15M14.5 12.5h.01" },
  landlord: { tint: "M4 21c0-4 3-6 6-6s6 2 6 6z", line: "M4 21c0-4 3-6 6-6s6 2 6 6M10 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8M18 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M18 9v6M18 13h2" },
  tenant: { tint: "M6 21c0-4 3-6 6-6s6 2 6 6z", line: "M6 21c0-4 3-6 6-6s6 2 6 6M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 10l9-8 9 8" },
  manager: { tint: "M5 21c0-4 3-6 7-6s7 2 7 6z", line: "M5 21c0-4 3-6 7-6s7 2 7 6M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 15l-1.5 2 1.5 3 1.5-3z" },
  agreement: { tint: "M5 3h9l5 5v13H5z", line: "M5 3h9l5 5v13H5zM14 3v5h5M8 11h6M8 14h8M8 18c1-2 2-2 2 0s1 1 2 0h4" },
  payment: { tint: "M3 7h15l3 3v9H3z", line: "M3 7h15l3 3v9H3zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 13h.01M18 13h.01M6 4h11" },
  evidence: { tint: "M6 3h8l4 4v14l-3-2-3 2-3-2-3 2z", line: "M6 3h8l4 4v14l-3-2-3 2-3-2-3 2zM9 11l2 2 4-4" },
  inspection: { tint: "M4 4h9l3 3v6H4z", line: "M12 20H4V4h9l3 3v4M7 9h5M7 13h3M16.5 19.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M19 18.5l2.5 2.5" },
  maintenance: { tint: "M14 4a5 5 0 0 0-3 7l-7 7 2 2 7-7a5 5 0 0 0 7-3z", line: "M15 3.5a5 5 0 0 0-4.5 7L4 17a2.1 2.1 0 0 0 3 3l6.500-6.500a5 5 0 0 0 7-6l-3.500 3.500-3-1-1-3z" },
  documents: { tint: "M8 7h8l4 4v10H8z", line: "M8 7h8l4 4v10H8zM16 7v4h4M4 17V3h10" },
  shared: { tint: "M9 9h6v6H9z", line: "M15 9V3H6L3 6v9h6M9 9h9l3 3v9H9z" },
  acknowledged: { tint: "M4 4h12l4 4v12H4z", line: "M4 4h12l4 4v12H4zM8 12.5l3 3 5-6" },
  disputed: { tint: "M5 4h11l3 4-3 4H5z", line: "M5 21V4h11l3 4-3 4H5M11 6.500v2.500M11 11h.01" },
  report: { tint: "M5 3h9l5 5v13H5z", line: "M5 3h9l5 5v13H5zM9 17v-3M12 17v-7M15 17v-5" },
  timeline: { tint: "M11 4h7l2 2v3h-9zM11 15h7l2 2v3h-9z", line: "M5 3v18M5 6.500h3M5 17.500h3M11 4h7l2 2v3h-9zM11 15h7l2 2v3h-9z" },
  notification: { tint: "M6 17v-7a6 6 0 0 1 12 0v7z", line: "M4 17h16M6 17v-7a6 6 0 0 1 12 0v7M10 21h4" },
  message: { tint: "M3 4h14l4 4v9H9l-6 4z", line: "M3 4h14l4 4v9H9l-6 4zM8 9h6M8 13h9" },
  security: { tint: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z", line: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 11h6v5H9zM10.500 11V9.500a1.500 1.500 0 0 1 3 0V11" },
  settings: { tint: "M9 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4M15 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4", line: "M3 7h4M11 7h10M9 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4M3 17h10M17 17h4M15 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4" },
};

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];

type IconProps = SVGProps<SVGSVGElement> & { name: IconName; size?: number; label?: string };

export function Icon({ name, size = 24, label, ...props }: IconProps) {
  const { tint, line } = icons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      overflow="visible"
      {...props}
    >
      {/* side of the block, then its front face */}
      <path d={tint} transform="translate(1.8 1.8)" fill="var(--tile-side)" />
      <path d={tint} fill="var(--tile-face)" />
      <path d={line} stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The icon mounted on a solid, rounded block.
export function IconTile({ name, size = 56 }: { name: IconName; size?: number }) {
  return (
    <span className="icon-tile" style={{ width: size, height: size, borderRadius: size * 0.28 }}>
      <Icon name={name} size={size * 0.6} />
    </span>
  );
}
