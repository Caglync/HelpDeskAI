import type { TicketStatus } from "../../types/ticket";

const STATUS_ORDER: TicketStatus[] = ["Open", "InProgress", "Resolved", "Closed"];

const STATUS_LABELS: Record<TicketStatus, string> = {
  Open: "Açık",
  InProgress: "İşlemde",
  Resolved: "Çözülen",
  Closed: "Kapalı",
};

const STATUS_COLORS: Record<TicketStatus, string> = {
  Open: "var(--color-status-open)",
  InProgress: "var(--color-status-inprogress)",
  Resolved: "var(--color-status-resolved)",
  Closed: "var(--color-status-closed)",
};

interface StatusDonutProps {
  counts: Record<TicketStatus, number>;
  total: number;
}

const RADIUS = 60;
const STROKE = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function StatusDonut({ counts, total }: StatusDonutProps) {
  let cumulative = 0;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center">
      <div className="relative h-40 w-40 shrink-0">
        <svg viewBox="0 0 160 160" className="h-40 w-40 -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={RADIUS}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth={STROKE}
          />
          {total > 0 &&
            STATUS_ORDER.map((status) => {
              const count = counts[status] ?? 0;
              if (count === 0) return null;

              const fraction = count / total;
              const length = fraction * CIRCUMFERENCE;
              const offset = cumulative;
              cumulative += length;

              return (
                <circle
                  key={status}
                  cx="80"
                  cy="80"
                  r={RADIUS}
                  fill="none"
                  stroke={STATUS_COLORS[status]}
                  strokeWidth={STROKE}
                  strokeDasharray={`${length} ${CIRCUMFERENCE - length}`}
                  strokeDashoffset={-offset}
                  strokeLinecap="butt"
                />
              );
            })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold text-[var(--color-text)]">
            {total}
          </span>
          <span className="text-xs text-[var(--color-text-muted)]">Toplam</span>
        </div>
      </div>

      <div className="w-full max-w-[220px] space-y-2.5">
        {STATUS_ORDER.map((status) => {
          const count = counts[status] ?? 0;
          const percent = total > 0 ? Math.round((count / total) * 100) : 0;

          return (
            <div key={status} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: STATUS_COLORS[status] }}
                />
                <span className="text-[var(--color-text-muted)]">
                  {STATUS_LABELS[status]}
                </span>
              </div>
              <div className="flex items-center gap-2 font-medium text-[var(--color-text)]">
                <span>{count}</span>
                <span className="w-9 text-right text-xs font-normal text-[var(--color-text-muted)]">
                  %{percent}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
