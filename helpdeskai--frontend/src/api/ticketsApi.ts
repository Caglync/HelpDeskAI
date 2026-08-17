import { apiClient } from "./client";
import type {
  CreateTicketPayload,
  Ticket,
  TicketStatus,
  UpdateTicketPayload,
} from "../types/ticket";

export const ticketsApi = {
  getTickets: () => apiClient.get<Ticket[]>("/api/Tickets"),

  getTicketById: (id: number) => apiClient.get<Ticket>(`/api/Tickets/${id}`),

  createTicket: (payload: CreateTicketPayload) =>
    apiClient.post<Ticket>("/api/Tickets", payload),

  updateTicket: (id: number, payload: UpdateTicketPayload) =>
    apiClient.put<Ticket>(`/api/Tickets/${id}`, payload),

  updateTicketStatus: (id: number, status: TicketStatus) =>
    apiClient.patch<Ticket>(`/api/Tickets/${id}/status`, { status }),

  deleteTicket: (id: number) => apiClient.delete<void>(`/api/Tickets/${id}`),
};
