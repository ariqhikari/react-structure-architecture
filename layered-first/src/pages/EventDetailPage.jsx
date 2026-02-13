import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Button } from "../components/Button";
import { useEventDetail } from "../hooks/useEvents";
import { useAuth } from "../hooks/useAuth";
import {
  formatDate,
  formatCurrency,
  daysUntilEvent,
} from "../utils/dateFormatter";
import { getAvailableSpots, isEventFull } from "../services/eventService";
import { purchaseTicket } from "../services/ticketService";
import { ROUTES } from "../constants/routes";

export const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { event, loading, error } = useEventDetail(id);
  const { user, isAuthenticated } = useAuth();
  const [purchasing, setPurchasing] = useState(false);
  const [purchaseError, setPurchaseError] = useState("");
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
      return;
    }

    try {
      setPurchasing(true);
      setPurchaseError("");
      await purchaseTicket(user.id, event.id);
      setPurchaseSuccess(true);

      setTimeout(() => {
        navigate(ROUTES.TICKETS);
      }, 2000);
    } catch (err) {
      setPurchaseError(err.message);
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 flex justify-center items-center">
          <div className="text-center">
            <p className="text-red-600 text-lg mb-4">
              {error || "Event tidak ditemukan"}
            </p>
            <Button onClick={() => navigate(ROUTES.HOME)}>
              Kembali ke Home
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const availableSpots = getAvailableSpots(event);
  const isFull = isEventFull(event);
  const daysUntil = daysUntilEvent(event.date);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Event Image */}
        <div className="relative h-96">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-8">
            <div className="inline-block px-3 py-1 bg-primary-600 text-white rounded-full text-sm font-semibold mb-3">
              {event.category}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {event.title}
            </h1>
            <p className="text-white/90 text-lg">Oleh {event.organizer}</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-8 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Tentang Event
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {event.description}
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Detail Event
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg
                      className="w-6 h-6 text-primary-600 mr-3 mt-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Tanggal & Waktu
                      </p>
                      <p className="text-gray-600">{formatDate(event.date)}</p>
                      <p className="text-gray-600">{event.time}</p>
                      {daysUntil > 0 && (
                        <p className="text-sm text-primary-600 mt-1">
                          {daysUntil} hari lagi
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start">
                    <svg
                      className="w-6 h-6 text-primary-600 mr-3 mt-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">Lokasi</p>
                      <p className="text-gray-600">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <svg
                      className="w-6 h-6 text-primary-600 mr-3 mt-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">Kapasitas</p>
                      <p className="text-gray-600">
                        {event.registered} / {event.capacity} terdaftar
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {availableSpots} tempat tersisa
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <div className="text-center mb-6">
                  <p className="text-gray-600 mb-2">Harga Tiket</p>
                  <p className="text-4xl font-bold text-primary-600">
                    {formatCurrency(event.price)}
                  </p>
                </div>

                {purchaseSuccess && (
                  <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 text-center">
                    Berhasil! Dialihkan ke tiket...
                  </div>
                )}

                {purchaseError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">
                    {purchaseError}
                  </div>
                )}

                <Button
                  fullWidth
                  onClick={handlePurchase}
                  disabled={isFull || purchasing || purchaseSuccess}
                  variant={isFull ? "secondary" : "primary"}
                >
                  {purchasing
                    ? "Memproses..."
                    : isFull
                      ? "Event Penuh"
                      : "Daftar Sekarang"}
                </Button>

                {!isAuthenticated && (
                  <p className="text-sm text-gray-600 text-center mt-4">
                    Anda harus login untuk mendaftar
                  </p>
                )}

                <div className="mt-6 pt-6 border-t">
                  <p className="text-sm text-gray-600 mb-3">Organized by</p>
                  <p className="font-semibold text-gray-900">
                    {event.organizer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
