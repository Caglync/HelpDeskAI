import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { TicketTable } from "../components/tickets/TicketTable";
import { ticketsApi } from "../api/ticketsApi";
import { ApiError } from "../api/client";
import { IconAlert, IconPlus, IconTicket } from "../components/icons";
import type { Ticket } from "../types/ticket";

export function TicketListPage() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const data = await ticketsApi.getTickets();

        if (!cancelled) {
          setTickets(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : "Ticketlar yüklenirken bir hata oluştu."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppLayout
      title="Ticketlar"
      action={
        <button
          onClick={() => navigate("/tickets/new")}
          className="flex items-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
        >
          <IconPlus className="h-4 w-4" />
          Yeni Ticket
        </button>
      }
    >
      {loading && (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-16 text-center text-sm text-[var(--color-text-muted)]">
          Ticketlar yükleniyor...
        </div>
      )}

      {!loading && error && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-16 text-center text-sm text-red-700">
          <IconAlert className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {!loading && !error && tickets.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
            <IconTicket className="h-6 w-6" />
          </div>
          <p className="text-sm text-[var(--color-text-muted)]">
            Henüz ticket bulunmuyor. İlk ticketınızı oluşturabilirsiniz.
          </p>
          <button
            onClick={() => navigate("/tickets/new")}
            className="mt-1 flex items-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <IconPlus className="h-4 w-4" />
            Yeni Ticket Oluştur
          </button>
        </div>
      )}

      {!loading && !error && tickets.length > 0 && (
        <div className="overflow-x-auto">
          <TicketTable tickets={tickets} />
        </div>
      )}
    </AppLayout>
  );
}
