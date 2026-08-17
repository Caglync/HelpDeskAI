import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import {
  TicketForm,
  type TicketFormValues,
} from "../components/tickets/TicketForm";
import { ticketsApi } from "../api/ticketsApi";
import { ApiError } from "../api/client";
import { IconAlert } from "../components/icons";

export function TicketCreatePage() {
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(values: TicketFormValues) {
    setSubmitting(true);
    setError(null);

    try {
      const ticket = await ticketsApi.createTicket({
        title: values.title,
        description: values.description,
      });

      navigate(`/tickets/${ticket.id}`);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Ticket oluşturulurken bir hata oluştu."
      );

      setSubmitting(false);
    }
  }

  return (
    <AppLayout title="Yeni Ticket">
      <div className="max-w-xl rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            <IconAlert className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <TicketForm
          initialValues={{
            title: "",
            description: "",
          }}
          submitLabel="Ticket Oluştur"
          submitting={submitting}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/tickets")}
        />
      </div>
    </AppLayout>
  );
}
