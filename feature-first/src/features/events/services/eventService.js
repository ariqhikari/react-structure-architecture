// Mock Events Data
export const mockEvents = [
  {
    id: 1,
    title: "Workshop Web Development",
    description:
      "Belajar fundamental web development dari basic hingga advanced. Cocok untuk pemula yang ingin memulai karir di bidang web development.",
    category: "Workshop",
    date: "2026-03-15",
    time: "09:00 - 16:00",
    location: "Auditorium Gedung A",
    capacity: 50,
    registered: 35,
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop",
    organizer: "Himpunan Mahasiswa Informatika",
    price: 50000,
  },
  {
    id: 2,
    title: "Seminar Kecerdasan Buatan",
    description:
      "Membahas perkembangan terkini AI dan machine learning serta aplikasinya dalam industri. Speaker dari praktisi industri.",
    category: "Seminar",
    date: "2026-03-20",
    time: "13:00 - 17:00",
    location: "Ruang Seminar Lantai 5",
    capacity: 100,
    registered: 87,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop",
    organizer: "Pusat Riset AI Kampus",
    price: 0,
  },
  {
    id: 3,
    title: "Kompetisi Hackathon 2026",
    description:
      "24 jam coding marathon untuk menciptakan solusi inovatif. Hadiah total 50 juta rupiah untuk para pemenang!",
    category: "Kompetisi",
    date: "2026-04-10",
    time: "08:00 - 08:00 (24 jam)",
    location: "Lab Komputer Terpadu",
    capacity: 75,
    registered: 72,
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop",
    organizer: "BEM Fakultas Teknik",
    price: 100000,
  },
  {
    id: 4,
    title: "Webinar Career Path in Tech",
    description:
      "Diskusi tentang berbagai jalur karir di industri teknologi dengan alumni yang sudah berkarir di perusahaan besar.",
    category: "Webinar",
    date: "2026-03-25",
    time: "19:00 - 21:00",
    location: "Online - Zoom Meeting",
    capacity: 500,
    registered: 234,
    image:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&auto=format&fit=crop",
    organizer: "Career Development Center",
    price: 0,
  },
  {
    id: 5,
    title: "Workshop UI/UX Design",
    description:
      "Hands-on workshop belajar design thinking dan tools design seperti Figma. Peserta akan membuat portfolio project.",
    category: "Workshop",
    date: "2026-04-05",
    time: "10:00 - 15:00",
    location: "Studio Design Gedung C",
    capacity: 30,
    registered: 30,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop",
    organizer: "Design Community",
    price: 75000,
  },
  {
    id: 6,
    title: "Seminar Cybersecurity",
    description:
      "Memahami ancaman cybersecurity modern dan cara melindungi data pribadi serta organisasi dari serangan.",
    category: "Seminar",
    date: "2026-04-15",
    time: "14:00 - 17:00",
    location: "Auditorium Utama",
    capacity: 150,
    registered: 98,
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop",
    organizer: "Information Security Club",
    price: 0,
  },
  {
    id: 7,
    title: "Kompetisi Business Plan",
    description:
      "Presentasikan ide bisnis inovatifmu dan menangkan pendanaan seed funding dari investor.",
    category: "Kompetisi",
    date: "2026-05-01",
    time: "08:00 - 18:00",
    location: "Business Incubator Center",
    capacity: 40,
    registered: 28,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop",
    organizer: "Entrepreneurship Center",
    price: 150000,
  },
  {
    id: 8,
    title: "Webinar Mental Health Awareness",
    description:
      "Pentingnya kesehatan mental bagi mahasiswa dan tips mengelola stress di masa perkuliahan.",
    category: "Webinar",
    date: "2026-03-30",
    time: "16:00 - 18:00",
    location: "Online - Google Meet",
    capacity: 300,
    registered: 156,
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop",
    organizer: "Student Counseling Center",
    price: 0,
  },
];

// Event Categories
export const eventCategories = [
  { value: "all", label: "Semua Kategori" },
  { value: "Seminar", label: "Seminar" },
  { value: "Workshop", label: "Workshop" },
  { value: "Kompetisi", label: "Kompetisi" },
  { value: "Webinar", label: "Webinar" },
];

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

// Register for event (increment registered count)
export const registerForEvent = (eventId) => {
  const event = mockEvents.find((e) => e.id === eventId);
  if (event) {
    event.registered += 1;
  }
};
