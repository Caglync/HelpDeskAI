import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  IconDashboard,
  IconLogout,
  IconPlus,
  IconTicket,
} from "../icons";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: IconDashboard, end: true },
  { to: "/tickets/new", label: "Yeni Ticket", icon: IconPlus, end: true },
  { to: "/tickets", label: "Ticketlar", icon: IconTicket, end: false },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 transform flex-col bg-[var(--color-sidebar-bg)] transition-transform duration-200 ease-out md:static md:z-auto md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-2.5 border-b border-[var(--color-sidebar-border)] px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] text-sm font-bold text-white shadow-sm">
            H
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight text-white">
              HelpDeskAI
            </div>
            <div className="text-[11px] text-[var(--color-sidebar-text)]">
              Smart IT Support
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--color-sidebar-active-bg)] text-white shadow-sm"
                    : "text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-bg-elevated)] hover:text-white"
                }`
              }
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {user && (
          <div className="border-t border-[var(--color-sidebar-border)] p-3">
            <div className="flex items-center gap-3 rounded-lg bg-[var(--color-sidebar-bg-elevated)] px-3 py-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-semibold text-white">
                {getInitials(user.name) || "?"}
              </div>
              <div className="min-w-0 flex-1 leading-tight">
                <div className="truncate text-sm font-medium text-white">
                  {user.name}
                </div>
                <div className="truncate text-[11px] text-[var(--color-sidebar-text)]">
                  {user.department}
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-sidebar-text)] transition-colors hover:bg-[var(--color-sidebar-bg-elevated)] hover:text-white"
            >
              <IconLogout className="h-[18px] w-[18px]" />
              Çıkış Yap
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
