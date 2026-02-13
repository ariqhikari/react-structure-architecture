import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoginPage, RegisterPage } from "../../features/auth";
import { EventsPage, EventDetailPage } from "../../features/events";
import { TicketHistoryPage } from "../../features/tickets";
import { ProtectedRoute } from "./ProtectedRoute";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<EventsPage Header={Header} Footer={Footer} />}
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/events/:id"
          element={<EventDetailPage Header={Header} Footer={Footer} />}
        />
        <Route
          path="/tickets"
          element={
            <ProtectedRoute>
              <TicketHistoryPage Header={Header} Footer={Footer} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
