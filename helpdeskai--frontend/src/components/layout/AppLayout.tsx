import { useState } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { HelpDeskAssistant } from "../assistant/HelpDeskAssistant";

interface AppLayoutProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

export function AppLayout({ title, action, children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={title}
          action={action}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 px-4 py-6 sm:px-8">{children}</main>
      </div>

      <HelpDeskAssistant />
    </div>
  );
}
