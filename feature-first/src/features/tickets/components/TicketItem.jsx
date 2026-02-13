import { Card } from "../../../shared/components/Card";
import {
  formatDate,
  formatCurrency,
} from "../../../shared/utils/dateFormatter";

export const TicketItem = ({ ticket }) => {
  const getStatusColor = (status) => {
    const colors = {
      Active: "bg-green-100 text-green-800",
      Expired: "bg-gray-100 text-gray-800",
      Cancelled: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <Card className="p-6 mb-4">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Event Image */}
        <div className="md:w-48 flex-shrink-0">
          <img
            src={ticket.event.image}
            alt={ticket.event.title}
            className="w-full h-32 md:h-full object-cover rounded-lg"
          />
        </div>

        {/* Ticket Details */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold text-gray-900">
              {ticket.event.title}
            </h3>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(ticket.status)}`}
            >
              {ticket.status}
            </span>
          </div>

          <div className="space-y-2 text-gray-600">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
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
              <span>
                {formatDate(ticket.event.date)} • {ticket.event.time}
              </span>
            </div>

            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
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
              <span>{ticket.event.location}</span>
            </div>

            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{formatCurrency(ticket.event.price)}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Tanggal Pembelian</p>
                <p className="font-medium">{formatDate(ticket.purchaseDate)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Kode Tiket</p>
                <p className="font-mono text-sm font-bold text-primary-600">
                  {ticket.qrCode}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
