import { TICKET_STATUSES, type TicketStatus } from "../../types/ticket";
import { IconChevronDown } from "../icons";

interface TicketStatusSelectProps {
  value: TicketStatus;
  onChange: (status: TicketStatus) => void;
  disabled?: boolean;
}

const STATUS_LABELS: Record<TicketStatus, string> = {
  Open: "Açık",
  InProgress: "İşlemde",
  Resolved: "Çözüldü",
  Closed: "Kapalı",
};

export function TicketStatusSelect({
  value,
  onChange,
  disabled,
}: TicketStatusSelectProps) {
  return (
    <div className="relative inline-block">
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value as TicketStatus)}
        className="appearance-none rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] py-2 pl-3 pr-9 text-sm font-medium text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] disabled:opacity-50"
      >
        {TICKET_STATUSES.map((status) => (
          <option key={status} value={status}>
            {STATUS_LABELS[status]}
          </option>
        ))}
      </select>
      <IconChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
    </div>
  );
}
