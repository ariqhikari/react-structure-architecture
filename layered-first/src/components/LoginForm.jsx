import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { validateLoginForm } from "../utils/validators";
import { Input } from "./Input";
import { Button } from "./Button";
import { ROUTES } from "../constants/routes";

export const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    // Validate form
    const validationErrors = validateLoginForm(
      formData.email,
      formData.password,
    );
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    const result = await login(formData.email, formData.password);
    setIsLoading(false);

    if (result.success) {
      navigate(ROUTES.HOME);
    } else {
      setApiError(result.error);
    }
  };

  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold text-center mb-8">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {apiError && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
            {apiError}
          </div>
        )}

        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="john@campus.edu"
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Masukkan password"
          required
        />

        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? "Loading..." : "Login"}
        </Button>
      </form>

      <p className="text-center mt-6 text-gray-600">
        Belum punya akun?{" "}
        <Link
          to={ROUTES.REGISTER}
          className="text-primary-600 hover:text-primary-700 font-medium"
        >
          Daftar di sini
        </Link>
      </p>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800 font-medium mb-2">Demo Account:</p>
        <p className="text-sm text-blue-700">Email: john@campus.edu</p>
        <p className="text-sm text-blue-700">Password: password123</p>
      </div>
    </div>
  );
};
