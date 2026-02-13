// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation (min 6 characters)
export const isValidPassword = (password) => {
  return password.length >= 6;
};

// Name validation
export const isValidName = (name) => {
  return name.trim().length >= 3;
};

// Form validation for login
export const validateLoginForm = (email, password) => {
  const errors = {};

  if (!email) {
    errors.email = "Email harus diisi";
  } else if (!isValidEmail(email)) {
    errors.email = "Format email tidak valid";
  }

  if (!password) {
    errors.password = "Password harus diisi";
  }

  return errors;
};

// Form validation for register
export const validateRegisterForm = (
  name,
  email,
  password,
  confirmPassword,
) => {
  const errors = {};

  if (!name) {
    errors.name = "Nama harus diisi";
  } else if (!isValidName(name)) {
    errors.name = "Nama minimal 3 karakter";
  }

  if (!email) {
    errors.email = "Email harus diisi";
  } else if (!isValidEmail(email)) {
    errors.email = "Format email tidak valid";
  }

  if (!password) {
    errors.password = "Password harus diisi";
  } else if (!isValidPassword(password)) {
    errors.password = "Password minimal 6 karakter";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Konfirmasi password harus diisi";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Password tidak cocok";
  }

  return errors;
};
