import { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { EventList } from "../components/EventList";
import { EventFilters } from "../components/EventFilters";
import {
  getEvents,
  searchEvents,
  filterEventsByCategory,
} from "../services/eventService";

export const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentSearch, setCurrentSearch] = useState("");
  const [currentCategory, setCurrentCategory] = useState("all");

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await getEvents();
      setEvents(data);
      setFilteredEvents(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchTerm) => {
    setCurrentSearch(searchTerm);
    applyFilters(searchTerm, currentCategory);
  };

  const handleCategoryFilter = async (category) => {
    setCurrentCategory(category);
    applyFilters(currentSearch, category);
  };

  const applyFilters = (searchTerm, category) => {
    let result = [...events];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        (event) =>
          event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.description.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Apply category filter
    if (category && category !== "all") {
      result = result.filter((event) => event.category === category);
    }

    setFilteredEvents(result);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Temukan Event Kampus Terbaik
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl">
              Jelajahi berbagai seminar, workshop, kompetisi, dan webinar yang
              diadakan di kampus
            </p>
          </div>
        </section>

        {/* Events Section */}
        <section className="container mx-auto px-4 py-12">
          <EventFilters
            onSearch={handleSearch}
            onFilterCategory={handleCategoryFilter}
          />

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {currentCategory === "all"
                ? "Semua Event"
                : `Event ${currentCategory}`}
            </h2>
            <p className="text-gray-600 mt-1">
              Menampilkan {filteredEvents.length} event
            </p>
          </div>

          <EventList events={filteredEvents} loading={loading} error={error} />
        </section>
      </main>

      <Footer />
    </div>
  );
};
