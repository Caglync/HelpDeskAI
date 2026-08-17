import type { TicketStatus } from "../../types/ticket";

const STATUS_LABELS: Record<TicketStatus, string> = {
  Open: "Açık",
  InProgress: "İşlemde",
  Resolved: "Çözüldü",
  Closed: "Kapalı",
};

const STATUS_STYLES: Record<TicketStatus, { color: string; bg: string }> = {
  Open: { color: "var(--color-status-open)", bg: "var(--color-status-open-bg)" },
  InProgress: {
    color: "var(--color-status-inprogress)",
    bg: "var(--color-status-inprogress-bg)",
  },
  Resolved: {
    color: "var(--color-status-resolved)",
    bg: "var(--color-status-resolved-bg)",
  },
  Closed: {
    color: "var(--color-status-closed)",
    bg: "var(--color-status-closed-bg)",
  },
};

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ color: style.color, backgroundColor: style.bg }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: style.color }}
      />
      {STATUS_LABELS[status]}
    </span>
  );
}
