import { mockEvents } from "../../events/services/eventService";

// Mock Tickets Data
const mockTickets = [
  {
    id: 1,
    eventId: 1,
    userId: 1,
    status: "Active",
    purchaseDate: "2026-02-10",
    qrCode: "QR-001-WORKSHOP-WEB",
  },
  {
    id: 2,
    eventId: 2,
    userId: 1,
    status: "Active",
    purchaseDate: "2026-02-12",
    qrCode: "QR-002-SEMINAR-AI",
  },
  {
    id: 3,
    eventId: 4,
    userId: 1,
    status: "Active",
    purchaseDate: "2026-02-14",
    qrCode: "QR-003-WEBINAR-CAREER",
  },
];

// Get tickets by user ID
export const getTicketsByUserId = async (userId) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const userTickets = mockTickets.filter((t) => t.userId === userId);

  // Enrich tickets with event data
  return userTickets.map((ticket) => {
    const event = mockEvents.find((e) => e.id === ticket.eventId);
    return {
      ...ticket,
      event,
    };
  });
};

// Get ticket by ID
export const getTicketById = async (id) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const ticket = mockTickets.find((t) => t.id === parseInt(id));
  if (!ticket) {
    throw new Error("Ticket tidak ditemukan");
  }

  const event = mockEvents.find((e) => e.id === ticket.eventId);
  return {
    ...ticket,
    event,
  };
};

// Purchase ticket (register for event)
export const purchaseTicket = async (userId, eventId) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Check if user already has ticket for this event
  const existingTicket = mockTickets.find(
    (t) => t.userId === userId && t.eventId === eventId,
  );

  if (existingTicket) {
    throw new Error("Anda sudah terdaftar untuk event ini");
  }

  // Create new ticket
  const newTicket = {
    id: mockTickets.length + 1,
    eventId,
    userId,
    status: "Active",
    purchaseDate: new Date().toISOString().split("T")[0],
    qrCode: `QR-${String(mockTickets.length + 1).padStart(3, "0")}-${Date.now()}`,
  };

  mockTickets.push(newTicket);

  // Update event registered count via event service
  const { registerForEvent } =
    await import("../../events/services/eventService");
  registerForEvent(eventId);

  return newTicket;
};
