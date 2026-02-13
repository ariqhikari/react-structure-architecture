import { mockTickets, mockEvents } from "../constants/mockData";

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

  // Update event registered count
  const event = mockEvents.find((e) => e.id === eventId);
  if (event) {
    event.registered += 1;
  }

  return newTicket;
};
