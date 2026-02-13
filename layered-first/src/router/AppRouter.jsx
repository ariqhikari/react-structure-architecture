import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";
import { EventDetailPage } from "../pages/EventDetailPage";
import { TicketHistoryPage } from "../pages/TicketHistoryPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { ROUTES } from "../constants/routes";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        <Route path={ROUTES.EVENT_DETAIL} element={<EventDetailPage />} />
        <Route
          path={ROUTES.TICKETS}
          element={
            <ProtectedRoute>
              <TicketHistoryPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
