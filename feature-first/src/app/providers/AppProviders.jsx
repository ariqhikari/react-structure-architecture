import { AuthProvider } from "../../features/auth";

export const AppProviders = ({ children }) => {
  return <AuthProvider>{children}</AuthProvider>;
};
