import { useNavigate } from "react-router-dom";
import type { Ticket } from "../../types/ticket";
import { TicketStatusBadge } from "../tickets/TicketStatusBadge";
import { formatRelativeTime } from "../../utils/format";

interface RecentTicketsListProps {
  tickets: Ticket[];
}

export function RecentTicketsList({ tickets }: RecentTicketsListProps) {
  const navigate = useNavigate();

  if (tickets.length === 0) {
    return (
      <div className="flex h-full items-center justify-center py-10 text-center text-sm text-[var(--color-text-muted)]">
        Henüz ticket bulunmuyor.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-[var(--color-border)]">
      {tickets.map((ticket) => (
        <li key={ticket.id}>
          <button
            onClick={() => navigate(`/tickets/${ticket.id}`)}
            className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-[var(--color-bg)]"
          >
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-[var(--color-text)]">
                {ticket.title}
              </div>
              <div className="mt-0.5 truncate text-xs text-[var(--color-text-muted)]">
                {ticket.createdByDepartment} • {ticket.createdByName}
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1.5">
              <TicketStatusBadge status={ticket.status} />
              <span className="text-xs text-[var(--color-text-muted)]">
                {formatRelativeTime(ticket.createdAt)}
              </span>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}
