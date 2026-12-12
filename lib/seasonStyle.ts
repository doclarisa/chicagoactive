import type { EventSeason } from "@/lib/freeEvents";

// Reuses the site's existing category palette (lib/categoryStyles.ts) instead
// of inventing new colors, so season color-coding stays visually consistent
// with the rest of the site. Shared between the season list and the month
// calendar grid on /guides/free-events-calendar-chicagoland.
export const SEASON_STYLE: Record<
  EventSeason,
  { icon: string; tint: string; ink: string; border: string; dot: string }
> = {
  Winter: { icon: "❄️", tint: "bg-flag-blue-tint", ink: "text-flag-blue-ink", border: "border-flag-blue-ink", dot: "bg-flag-blue-ink" },
  Spring: { icon: "🌷", tint: "bg-cat-green-tint", ink: "text-cat-green-ink", border: "border-cat-green-ink", dot: "bg-cat-green-ink" },
  Summer: { icon: "☀️", tint: "bg-cat-amber-tint", ink: "text-cat-amber-ink", border: "border-cat-amber-ink", dot: "bg-cat-amber-ink" },
  Fall: { icon: "🍁", tint: "bg-cat-orange-tint", ink: "text-cat-orange-ink", border: "border-cat-orange-ink", dot: "bg-cat-orange-ink" },
};
