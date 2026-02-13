import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TicketList } from "../components/TicketList";
import { useAuth } from "../hooks/useAuth";
import { useTickets } from "../hooks/useTickets";

export const TicketHistoryPage = () => {
  const { user } = useAuth();
  const { tickets, loading, error } = useTickets(user?.id);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">My Tickets</h1>
            <p className="text-primary-100">
              Lihat semua tiket event yang sudah kamu daftar
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Riwayat Tiket</h2>
            <p className="text-gray-600 mt-1">
              {tickets.length > 0
                ? `Kamu memiliki ${tickets.length} tiket`
                : "Belum ada tiket"}
            </p>
          </div>

          <TicketList tickets={tickets} loading={loading} error={error} />
        </section>
      </main>

      <Footer />
    </div>
  );
};
