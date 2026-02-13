import { useNavigate } from "react-router-dom";
import { Card } from "../../../shared/components/Card";
import { Button } from "../../../shared/components/Button";
import {
  formatDate,
  formatCurrency,
} from "../../../shared/utils/dateFormatter";
import { getAvailableSpots, isEventFull } from "../services/eventService";

export const EventCard = ({ event }) => {
  const navigate = useNavigate();
  const availableSpots = getAvailableSpots(event);
  const isFull = isEventFull(event);

  const handleClick = () => {
    navigate(`/events/${event.id}`);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Seminar: "bg-blue-100 text-blue-800",
      Workshop: "bg-green-100 text-green-800",
      Kompetisi: "bg-purple-100 text-purple-800",
      Webinar: "bg-orange-100 text-orange-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <Card hover onClick={handleClick}>
      <div className="relative">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
        <div
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(event.category)}`}
        >
          {event.category}
        </div>
        {isFull && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            FULL
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {event.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <svg
              className="w-4 h-4 mr-2"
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
            {formatDate(event.date)} • {event.time}
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <svg
              className="w-4 h-4 mr-2"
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
            {event.location}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <span className="text-2xl font-bold text-primary-600">
              {formatCurrency(event.price)}
            </span>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">
              {availableSpots} / {event.capacity} tersisa
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};
