// One stroke icon set (1.6px on a 16px grid) so every glyph shares weight and caps.
type IconName = "arrow-up-right" | "arrow-up" | "arrow-down" | "menu" | "close" | "plus";

const PATHS: Record<IconName, string> = {
  "arrow-up-right": "M5 11 11 5M6 5h5v5",
  "arrow-up": "M8 13V3.5M4 7.5l4-4 4 4",
  "arrow-down": "M8 3v9.5M4 8.5l4 4 4-4",
  menu: "M2.5 5h11M2.5 11h11",
  close: "M4 4l8 8M12 4l-8 8",
  plus: "M8 3v10M3 8h10",
};

export default function Icon({ name, className = "icon" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
