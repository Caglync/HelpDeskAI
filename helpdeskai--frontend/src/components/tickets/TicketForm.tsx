import { useState, type FormEvent } from "react";
import { IconAlert } from "../icons";

export interface TicketFormValues {
  title: string;
  description: string;
  createdBy?: string;
}

interface TicketFormProps {
  initialValues: TicketFormValues;
  showCreatedBy?: boolean;
  submitLabel: string;
  onSubmit: (values: TicketFormValues) => void;
  onCancel?: () => void;
  submitting?: boolean;
}

export function TicketForm({
  initialValues,
  showCreatedBy = false,
  submitLabel,
  onSubmit,
  onCancel,
  submitting = false,
}: TicketFormProps) {
  const [title, setTitle] = useState(initialValues.title);
  const [description, setDescription] = useState(initialValues.description);
  const [createdBy, setCreatedBy] = useState(initialValues.createdBy ?? "");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!title.trim()) {
      setError("Başlık zorunludur.");
      return;
    }
    if (showCreatedBy && !createdBy.trim()) {
      setError("Oluşturan alanı zorunludur.");
      return;
    }

    setError(null);
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      ...(showCreatedBy ? { createdBy: createdBy.trim() } : {}),
    });
  }

  const inputClasses =
    "w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          <IconAlert className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="title"
          className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
        >
          Başlık
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputClasses}
          placeholder="Sorunun kısa özeti"
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
        >
          Açıklama
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={5}
          className={`${inputClasses} resize-none`}
          placeholder="Ticket'ın çözümüne yardımcı olacak detaylar"
        />
      </div>

      {showCreatedBy && (
        <div>
          <label
            htmlFor="createdBy"
            className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
          >
            Oluşturan
          </label>
          <input
            id="createdBy"
            type="text"
            value={createdBy}
            onChange={(e) => setCreatedBy(e.target.value)}
            className={inputClasses}
            placeholder="Adınız"
          />
        </div>
      )}

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
        >
          {submitting ? "Kaydediliyor..." : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-bg)] disabled:opacity-50"
          >
            İptal
          </button>
        )}
      </div>
    </form>
  );
}
