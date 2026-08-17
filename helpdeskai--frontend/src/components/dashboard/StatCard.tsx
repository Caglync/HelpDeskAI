import type { ReactNode } from "react";

type Accent = "blue" | "amber" | "green" | "slate" | "cyan";

const ACCENT_STYLES: Record<Accent, { bg: string; fg: string }> = {
  blue: { bg: "var(--color-status-open-bg)", fg: "var(--color-status-open)" },
  amber: {
    bg: "var(--color-status-inprogress-bg)",
    fg: "var(--color-status-inprogress)",
  },
  green: {
    bg: "var(--color-status-resolved-bg)",
    fg: "var(--color-status-resolved)",
  },
  slate: {
    bg: "var(--color-status-closed-bg)",
    fg: "var(--color-status-closed)",
  },
  cyan: { bg: "var(--color-accent-soft)", fg: "var(--color-accent)" },
};

interface StatCardProps {
  label: string;
  value: number;
  icon: ReactNode;
  accent: Accent;
}

export function StatCard({ label, value, icon, accent }: StatCardProps) {
  const style = ACCENT_STYLES[accent];

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: style.bg, color: style.fg }}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-xs font-medium text-[var(--color-text-muted)]">
            {label}
          </div>
          <div className="text-2xl font-semibold text-[var(--color-text)]">
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}
