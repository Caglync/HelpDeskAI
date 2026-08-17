import { IconAlert } from "../icons";

interface DeleteTicketDialogProps {
  ticketTitle: string;
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  deleting?: boolean;
}

export function DeleteTicketDialog({
  ticketTitle,
  open,
  onConfirm,
  onCancel,
  deleting = false,
}: DeleteTicketDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-2xl">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
          <IconAlert className="h-5 w-5" />
        </div>

        <h2 className="mt-4 text-base font-semibold text-[var(--color-text)]">
          Ticket silinsin mi?
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          "{ticketTitle}" kalıcı olarak silinecek. Bu işlem geri alınamaz.
        </p>
        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-bg)] disabled:opacity-50"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
          >
            {deleting ? "Siliniyor..." : "Sil"}
          </button>
        </div>
      </div>
    </div>
  );
}
