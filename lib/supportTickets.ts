export type TicketStatus = "Open" | "In Progress" | "Resolved";

export type SupportTicket = {
  id: string;
  studentName: string;
  mobile?: string;
  subject: string;
  category: string;
  message: string;
  status: TicketStatus;
  priority: "Normal" | "High";
  createdAt: string;
  updatedAt: string;
  adminNote?: string;
};

export const supportTicketsKey = "mbp-support-tickets";
