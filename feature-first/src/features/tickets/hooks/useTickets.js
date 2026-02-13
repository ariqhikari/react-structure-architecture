import { useState, useEffect } from "react";
import { getTicketsByUserId } from "../services/ticketService";

// Hook for fetching user tickets
export const useTickets = (userId) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      if (!userId) {
        setTickets([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getTicketsByUserId(userId);
        setTickets(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, [userId]);

  const refetch = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const data = await getTicketsByUserId(userId);
      setTickets(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { tickets, loading, error, refetch };
};
