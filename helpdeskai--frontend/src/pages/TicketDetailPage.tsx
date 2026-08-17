import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import {
  TicketForm,
  type TicketFormValues,
} from "../components/tickets/TicketForm";
import { TicketStatusBadge } from "../components/tickets/TicketStatusBadge";
import { TicketStatusSelect } from "../components/tickets/TicketStatusSelect";
import { DeleteTicketDialog } from "../components/tickets/DeleteTicketDialog";
import { ticketsApi } from "../api/ticketsApi";
import { ApiError } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { formatDateTime } from "../utils/format";
import { IconAlert } from "../components/icons";
import type { Ticket, TicketStatus } from "../types/ticket";

export function TicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Giriş yapan kullanıcıyı AuthContext'ten alıyoruz.
  const { user } = useAuth();

  // Kullanıcı Admin mi?
  const isAdmin = user?.role === "Admin";

  const ticketId = Number(id);

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const data = await ticketsApi.getTicketById(ticketId);

        if (!cancelled) {
          setTicket(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : "Ticket yüklenirken bir hata oluştu."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (!Number.isNaN(ticketId)) {
      load();
    } else {
      setLoading(false);
      setError("Geçersiz ticket ID.");
    }

    return () => {
      cancelled = true;
    };
  }, [ticketId]);

  async function handleEditSubmit(values: TicketFormValues) {
    if (!ticket) return;

    setSavingEdit(true);

    try {
      const updated = await ticketsApi.updateTicket(ticket.id, {
        title: values.title,
        description: values.description,
      });

      setTicket(updated);
      setIsEditing(false);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Değişiklikler kaydedilirken bir hata oluştu."
      );
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleStatusChange(status: TicketStatus) {
    if (!ticket) return;

    setUpdatingStatus(true);
    setStatusError(null);

    try {
      const updated = await ticketsApi.updateTicketStatus(
        ticket.id,
        status
      );

      setTicket(updated);
    } catch (err) {
      setStatusError(
        err instanceof ApiError
          ? err.message
          : "Ticket durumu güncellenirken bir hata oluştu."
      );
    } finally {
      setUpdatingStatus(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!ticket) return;

    setDeleting(true);

    try {
      await ticketsApi.deleteTicket(ticket.id);

      navigate("/tickets");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Ticket silinirken bir hata oluştu."
      );

      setDeleting(false);
      setDeleteOpen(false);
    }
  }

  return (
    <AppLayout title={ticket ? `Ticket #${ticket.id}` : "Ticket"}>
      {loading && (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-16 text-center text-sm text-[var(--color-text-muted)]">
          Ticket yükleniyor...
        </div>
      )}

      {!loading && error && !ticket && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-16 text-center text-sm text-red-700">
          <IconAlert className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {!loading && ticket && (
        <div className="max-w-2xl space-y-4">
          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              <IconAlert className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-[var(--color-text-muted)]">
                  #{ticket.id}
                </div>

                <div className="mt-1.5 flex items-center gap-3">
                  <TicketStatusBadge status={ticket.status} />
                </div>
              </div>

              {/* Düzenle ve Sil butonlarını sadece Admin görür. */}
              {!isEditing && isAdmin && (
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-bg)]"
                  >
                    Düzenle
                  </button>

                  <button
                    onClick={() => setDeleteOpen(true)}
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                  >
                    Sil
                  </button>
                </div>
              )}
            </div>

            {isEditing ? (
              <TicketForm
                initialValues={{
                  title: ticket.title,
                  description: ticket.description,
                }}
                submitLabel="Değişiklikleri Kaydet"
                submitting={savingEdit}
                onSubmit={handleEditSubmit}
                onCancel={() => setIsEditing(false)}
              />
            ) : (
              <>
                <h2 className="text-xl font-semibold text-[var(--color-text)]">
                  {ticket.title}
                </h2>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {ticket.description || "Açıklama girilmemiş."}
                </p>
              </>
            )}

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
                  Oluşturan
                </dt>

                <dd className="mt-1 text-[var(--color-text)]">
                  {ticket.createdByName}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
                  Departman
                </dt>

                <dd className="mt-1 text-[var(--color-text)]">
                  {ticket.createdByDepartment}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
                  Oluşturulma Tarihi
                </dt>

                <dd className="mt-1 text-[var(--color-text)]">
                  {formatDateTime(ticket.createdAt)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-[var(--color-text)]">
              Durum
            </h3>

            {isAdmin ? (
              <>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                  İş ilerledikçe ticket durumunu güncelleyin.
                </p>

                {statusError && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                    <IconAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    {statusError}
                  </div>
                )}

                <div className="mt-3">
                  <TicketStatusSelect
                    value={ticket.status}
                    onChange={handleStatusChange}
                    disabled={updatingStatus}
                  />
                </div>
              </>
            ) : (
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                Ticket durumu IT/Admin tarafından güncellenir.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Silme penceresi de sadece Admin için oluşturulur. */}
      {ticket && isAdmin && (
        <DeleteTicketDialog
          ticketTitle={ticket.title}
          open={deleteOpen}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteOpen(false)}
          deleting={deleting}
        />
      )}
    </AppLayout>
  );
}
