import { useEffect, useMemo, useState } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { StatCard } from "../components/dashboard/StatCard";
import { StatusDonut } from "../components/dashboard/StatusDonut";
import { RecentTicketsList } from "../components/dashboard/RecentTicketsList";
import { ticketsApi } from "../api/ticketsApi";
import { ApiError } from "../api/client";
import { useAuth } from "../context/AuthContext";
import type { Ticket, TicketStatus } from "../types/ticket";
import {
  IconAlert,
  IconCheckCircle,
  IconClock,
  IconTicket,
} from "../components/icons";

const RECENT_COUNT = 5;

export function DashboardPage() {
  const { user } = useAuth();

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
              : "Dashboard verileri yüklenirken bir hata oluştu."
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

  const counts = useMemo(() => {
    const base: Record<TicketStatus, number> = {
      Open: 0,
      InProgress: 0,
      Resolved: 0,
      Closed: 0,
    };

    for (const ticket of tickets) {
      base[ticket.status] = (base[ticket.status] ?? 0) + 1;
    }

    return base;
  }, [tickets]);

  const recentTickets = useMemo(() => {
    return [...tickets]
      .sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, RECENT_COUNT);
  }, [tickets]);

  const total = tickets.length;

  return (
    <AppLayout title="Dashboard">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[var(--color-text)]">
          Hoş geldin, {user?.name?.split(" ")[0] ?? ""}! 👋
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          {loading
            ? "Ticket verileri yükleniyor..."
            : `Sistemde toplam ${total} ticket bulunuyor.`}
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-10 text-center text-sm text-[var(--color-text-muted)]">
          Yükleniyor...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            <StatCard
              label="Toplam Ticket"
              value={total}
              icon={<IconTicket className="h-5 w-5" />}
              accent="cyan"
            />
            <StatCard
              label="Açık"
              value={counts.Open}
              icon={<IconAlert className="h-5 w-5" />}
              accent="blue"
            />
            <StatCard
              label="İşlemde"
              value={counts.InProgress}
              icon={<IconClock className="h-5 w-5" />}
              accent="amber"
            />
            <StatCard
              label="Çözülen"
              value={counts.Resolved}
              icon={<IconCheckCircle className="h-5 w-5" />}
              accent="green"
            />
            <StatCard
              label="Kapalı"
              value={counts.Closed}
              icon={<IconTicket className="h-5 w-5" />}
              accent="slate"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-5">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm lg:col-span-2">
              <h3 className="text-sm font-semibold text-[var(--color-text)]">
                Ticket Durumu
              </h3>
              <div className="mt-4">
                <StatusDonut counts={counts} total={total} />
              </div>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm lg:col-span-3">
              <h3 className="text-sm font-semibold text-[var(--color-text)]">
                Son Ticketlar
              </h3>
              <div className="mt-2">
                <RecentTicketsList tickets={recentTickets} />
              </div>
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
}
