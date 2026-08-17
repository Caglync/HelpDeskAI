import { IconChat, IconClose } from "../icons";

interface AssistantButtonProps {
  open: boolean;
  onClick: () => void;
}

export function AssistantButton({ open, onClick }: AssistantButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "Asistanı kapat" : "HelpDeskAI asistanını aç"}
      className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] text-white shadow-lg shadow-blue-900/20 transition-transform hover:scale-105 active:scale-95"
    >
      {open ? (
        <IconClose className="h-6 w-6" />
      ) : (
        <IconChat className="h-6 w-6" />
      )}
    </button>
  );
}
