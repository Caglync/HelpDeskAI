import type { ReactNode } from "react";
import { useAuth } from "../../context/AuthContext";
import { IconMenu } from "../icons";

interface HeaderProps {
  title: string;
  action?: ReactNode;
  onMenuClick?: () => void;
}

export function Header({ title, action, onMenuClick }: HeaderProps) {
  const { user } = useAuth();

  const isAdmin = user?.role === "Admin";

  return (
    <header className="flex h-16 items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenuClick}
          className="-ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg)] md:hidden"
          aria-label="Menüyü aç"
        >
          <IconMenu />
        </button>

        <h1 className="truncate text-lg font-semibold tracking-tight text-[var(--color-text)]">
          {title}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        {action}

        {user && (
          <div className="hidden items-center gap-3 border-l border-[var(--color-border)] pl-4 sm:flex">
            <div className="text-right leading-tight">
              <div className="text-sm font-medium text-[var(--color-text)]">
                {user.name}
              </div>
              <div className="text-xs text-[var(--color-text-muted)]">
                {user.department}
              </div>
            </div>

            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                isAdmin
                  ? "bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
                  : "bg-[var(--color-status-closed-bg)] text-[var(--color-status-closed)]"
              }`}
            >
              {isAdmin ? "Admin" : "Kullanıcı"}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
