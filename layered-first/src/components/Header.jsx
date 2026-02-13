import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Button } from "./Button";
import { ROUTES } from "../constants/routes";

export const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to={ROUTES.HOME} className="flex items-center">
            <h1 className="text-2xl font-bold text-primary-600">CampusEvent</h1>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to={ROUTES.HOME}
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Events
            </Link>
            {isAuthenticated && (
              <Link
                to={ROUTES.TICKETS}
                className="text-gray-700 hover:text-primary-600 transition-colors"
              >
                My Tickets
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600 hidden sm:inline">
                  Hi, {user?.name}
                </span>
                <Button variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to={ROUTES.LOGIN}>
                  <Button variant="outline">Login</Button>
                </Link>
                <Link to={ROUTES.REGISTER}>
                  <Button>Register</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
