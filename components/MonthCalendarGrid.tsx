import { buildMonthGrid, eventsOnDay, MONTH_NAMES, WEEKDAY_HEADERS } from "@/lib/calendarGrid";
import { SEASON_STYLE } from "@/lib/seasonStyle";
import type { FreeEvent } from "@/lib/freeEvents";

type Props = {
  year: number;
  monthIndex0: number; // 0=January
  events: FreeEvent[];
  isCurrentMonth: boolean;
};

export default function MonthCalendarGrid({ year, monthIndex0, events, isCurrentMonth }: Props) {
  const weeks = buildMonthGrid(year, monthIndex0);

  return (
    <div className="rounded-card bg-card p-4 shadow-sm ring-1 ring-black/5 sm:p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-extrabold tracking-tight text-ink">
          {MONTH_NAMES[monthIndex0]} {year}
        </h3>
        {isCurrentMonth && (
          <span className="rounded-pill bg-cat-pink-tint px-3 py-1 text-sm font-bold text-cat-pink-ink">
            This month
          </span>
        )}
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-sm font-bold text-ink-muted">
        {WEEKDAY_HEADERS.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {weeks.flat().map((cell) => {
          const dayEvents = cell.inMonth ? eventsOnDay(cell.date, events) : [];
          return (
            <div
              key={cell.date}
              className={`min-h-[4.5rem] rounded-lg p-1 text-left sm:min-h-20 ${
                cell.inMonth ? "bg-background" : "bg-transparent"
              }`}
            >
              <div className={`text-sm font-semibold ${cell.inMonth ? "text-ink" : "text-ink-muted/40"}`}>
                {cell.dayOfMonth}
              </div>
              <div className="mt-1 flex flex-col gap-0.5">
                {dayEvents.slice(0, 3).map((event) => {
                  const style = SEASON_STYLE[event.season];
                  const estimated = event.calendar?.confidence === "estimated";
                  return (
                    <a
                      key={event.slug}
                      href={`#${event.slug}`}
                      title={`${event.name}${estimated ? " — estimated date, verify" : ""}`}
                      className={`block truncate rounded px-1 text-[0.65rem] font-semibold leading-tight no-underline sm:text-xs ${style.tint} ${style.ink} ${
                        estimated ? "border border-dashed" : ""
                      } ${estimated ? style.border : ""}`}
                    >
                      {estimated ? "~ " : ""}
                      {event.name}
                    </a>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
