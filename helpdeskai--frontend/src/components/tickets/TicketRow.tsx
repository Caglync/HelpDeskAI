import { useNavigate } from "react-router-dom";
import type { Ticket } from "../../types/ticket";
import { TicketStatusBadge } from "./TicketStatusBadge";
import { formatDate } from "../../utils/format";

export function TicketRow({ ticket }: { ticket: Ticket }) {
  const navigate = useNavigate();

  return (
    <tr
      onClick={() => navigate(`/tickets/${ticket.id}`)}
      className="cursor-pointer border-b border-[var(--color-border)] transition-colors last:border-0 hover:bg-[var(--color-bg)]"
    >
      <td className="px-4 py-3.5 font-mono text-xs text-[var(--color-text-muted)]">
        #{ticket.id}
      </td>
      <td className="px-4 py-3.5">
        <div className="text-sm font-medium text-[var(--color-text)]">
          {ticket.title}
        </div>
      </td>
      <td className="px-4 py-3.5">
        <TicketStatusBadge status={ticket.status} />
      </td>
      <td className="px-4 py-3.5 text-sm text-[var(--color-text-muted)]">
        {ticket.createdByName}
      </td>
      <td className="px-4 py-3.5 text-sm text-[var(--color-text-muted)]">
        {ticket.createdByDepartment}
      </td>
      <td className="px-4 py-3.5 text-sm text-[var(--color-text-muted)]">
        {formatDate(ticket.createdAt)}
      </td>
    </tr>
  );
}
