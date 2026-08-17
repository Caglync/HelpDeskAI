export type TicketStatus = "Open" | "InProgress" | "Resolved" | "Closed";

export const TICKET_STATUSES: TicketStatus[] = [
  "Open",
  "InProgress",
  "Resolved",
  "Closed",
];

export interface Ticket {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  status: TicketStatus;

  createdByUserId: number;
  createdByName: string;
  createdByDepartment: string;
}

export interface CreateTicketPayload {
  title: string;
  description: string;
}

export interface UpdateTicketPayload {
  title: string;
  description: string;
}