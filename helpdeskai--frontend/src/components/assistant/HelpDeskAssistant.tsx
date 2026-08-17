import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { AssistantButton } from "./AssistantButton";
import { AssistantWindow } from "./AssistantWindow";
import type { AssistantMessage, AssistantQuickAction } from "./AssistantWindow";
import {
  getAssistantReply,
  INTERNET_TIP,
  PASSWORD_TIP,
  PRINTER_TIP,
} from "./assistantResponses";
import { IconLock, IconPlus, IconPrinter, IconTicket, IconWifi } from "../icons";

let messageId = 0;
function nextId() {
  messageId += 1;
  return `msg-${messageId}`;
}

const QUICK_ACTIONS: AssistantQuickAction[] = [
  { key: "new-ticket", label: "Yeni Ticket Oluştur", icon: <IconPlus className="h-3.5 w-3.5" /> },
  { key: "view-tickets", label: "Ticketlarımı Görüntüle", icon: <IconTicket className="h-3.5 w-3.5" /> },
  { key: "printer", label: "Yazıcı Sorunu", icon: <IconPrinter className="h-3.5 w-3.5" /> },
  { key: "internet", label: "İnternet Sorunu", icon: <IconWifi className="h-3.5 w-3.5" /> },
  { key: "password", label: "Şifre Yardımı", icon: <IconLock className="h-3.5 w-3.5" /> },
];

/**
 * Frontend-only floating assistant. No AI backend / external API is
 * called — replies are generated locally via assistantResponses.ts.
 */
export function HelpDeskAssistant() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>(() => [
    {
      id: nextId(),
      from: "bot",
      text: `Merhaba ${user?.name ?? ""}! 👋 Size nasıl yardımcı olabilirim?`,
    },
  ]);

  function addMessage(from: AssistantMessage["from"], text: string) {
    setMessages((prev) => [...prev, { id: nextId(), from, text }]);
  }

  function handleQuickAction(key: string) {
    const action = QUICK_ACTIONS.find((item) => item.key === key);
    if (action) {
      addMessage("user", action.label);
    }

    switch (key) {
      case "new-ticket":
        addMessage("bot", "Sizi yeni ticket oluşturma sayfasına yönlendiriyorum.");
        navigate("/tickets/new");
        setOpen(false);
        break;
      case "view-tickets":
        addMessage("bot", "Sizi ticketlarınıza yönlendiriyorum.");
        navigate("/tickets");
        setOpen(false);
        break;
      case "printer":
        addMessage("bot", PRINTER_TIP);
        break;
      case "internet":
        addMessage("bot", INTERNET_TIP);
        break;
      case "password":
        addMessage("bot", PASSWORD_TIP);
        break;
      default:
        break;
    }
  }

  function handleSend(text: string) {
    addMessage("user", text);

    const reply = getAssistantReply(text);
    addMessage("bot", reply.text);

    if (reply.navigateTo) {
      navigate(reply.navigateTo);
      setOpen(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <AssistantWindow
          messages={messages}
          quickActions={QUICK_ACTIONS}
          onQuickAction={handleQuickAction}
          onSend={handleSend}
          onClose={() => setOpen(false)}
        />
      )}

      <AssistantButton open={open} onClick={() => setOpen((prev) => !prev)} />
    </div>
  );
}
