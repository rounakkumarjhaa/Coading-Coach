import React, { useMemo, useState } from "react";
import { formatDateKey } from "../utils/analytics.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function Heatmap({ activity = {}, compact = false }) {
  const [hovered, setHovered] = useState(null);

  const { weeks, monthLabels, maxCount } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    const totalDays = compact ? 182 : 364;
    start.setDate(start.getDate() - totalDays);
    start.setDate(start.getDate() - start.getDay());

    const weeksArr = [];
    const monthMarks = {};
    let lastMonth = -1;
    let lastLabelWeek = -10;
    let maxVal = 1;

    const cursor = new Date(start);
    let weekIdx = 0;
    while (cursor <= today) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        const key = formatDateKey(cursor);
        const count = Number(activity[key] || 0);
        if (count > maxVal) maxVal = count;
        if (d === 0) {
          const m = cursor.getMonth();
          if (m !== lastMonth) {
            if (weekIdx - lastLabelWeek >= 3) {
              monthMarks[weekIdx] = MONTHS[m];
              lastLabelWeek = weekIdx;
            }
            lastMonth = m;
          }
        }
        week.push({
          key,
          count,
          future: cursor > today,
          label: cursor.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
          })
        });
        cursor.setDate(cursor.getDate() + 1);
      }
      weeksArr.push(week);
      weekIdx++;
    }

    return { weeks: weeksArr, monthLabels: monthMarks, maxCount: maxVal };
  }, [activity, compact]);

  const getCellColor = (count, future) => {
    if (future) return "bg-transparent";
    if (!count) return "bg-slate-200/80 dark:bg-white/[0.06]";
    const ratio = count / maxCount;
    if (ratio <= 0.25) return "bg-emerald-200 dark:bg-[#0e4429]";
    if (ratio <= 0.5) return "bg-emerald-400 dark:bg-[#006d32]";
    if (ratio <= 0.75) return "bg-emerald-500 dark:bg-[#26a641]";
    return "bg-emerald-600 dark:bg-[#39d353] shadow-[0_0_8px_rgba(52,211,153,0.45)]";
  };

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-[var(--text-secondary)]">
        <span className="font-mono-num text-[11px] min-h-[22px] inline-flex items-center">
          {hovered ? (
            <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {hovered.label}: <strong>{hovered.count}</strong> submission{hovered.count === 1 ? "" : "s"}
            </span>
          ) : (
            <span>Hover over any square to inspect daily submissions</span>
          )}
        </span>
        <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-[3px] bg-slate-200/80 dark:bg-white/[0.06]" />
          <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-200 dark:bg-[#0e4429]" />
          <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-400 dark:bg-[#006d32]" />
          <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-500 dark:bg-[#26a641]" />
          <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-600 dark:bg-[#39d353]" />
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="inline-flex flex-col gap-1.5 min-w-max">
          <div className="flex items-center gap-[3px] pl-7 text-[10px] font-mono-num text-[var(--text-muted)]">
            {weeks.map((_, idx) => (
              <div key={idx} className="w-[11px] shrink-0">
                {monthLabels[idx] || ""}
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2">
            <div className="flex flex-col justify-between h-[95px] text-[10px] font-mono-num text-[var(--text-muted)] py-0.5 pr-1">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            <div className="flex gap-[3px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.map((day) => (
                    <button
                      type="button"
                      key={day.key}
                      onMouseEnter={() => !day.future && setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      aria-label={`${day.label}: ${day.count} submissions`}
                      className={`w-[11px] h-[11px] rounded-[3px] transition-transform duration-100 hover:scale-125 focus:outline-none ${getCellColor(
                        day.count,
                        day.future
                      )}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
