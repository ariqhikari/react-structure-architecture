import { mockEvents } from "../constants/mockData";

// Get all events
export const getEvents = async () => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockEvents;
};

// Get event by ID
export const getEventById = async (id) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const event = mockEvents.find((e) => e.id === parseInt(id));
  if (!event) {
    throw new Error("Event tidak ditemukan");
  }
  return event;
};

// Search events by keyword
export const searchEvents = async (keyword) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  if (!keyword) return mockEvents;

  return mockEvents.filter(
    (event) =>
      event.title.toLowerCase().includes(keyword.toLowerCase()) ||
      event.description.toLowerCase().includes(keyword.toLowerCase()),
  );
};

// Filter events by category
export const filterEventsByCategory = async (category) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  if (!category || category === "all") return mockEvents;

  return mockEvents.filter((event) => event.category === category);
};

// Get available spots for event
export const getAvailableSpots = (event) => {
  return event.capacity - event.registered;
};

// Check if event is full
export const isEventFull = (event) => {
  return event.registered >= event.capacity;
};
