// Mock Users Data for auth feature
const mockUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@campus.edu",
    password: "password123",
    role: "student",
  },
];

// Simulate login API call
export const login = async (email, password) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const user = mockUsers.find(
    (u) => u.email === email && u.password === password,
  );

  if (!user) {
    throw new Error("Email atau password salah");
  }

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

// Simulate register API call
export const register = async (name, email, password) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Check if email already exists
  const existingUser = mockUsers.find((u) => u.email === email);
  if (existingUser) {
    throw new Error("Email sudah terdaftar");
  }

  // Create new user
  const newUser = {
    id: mockUsers.length + 1,
    name,
    email,
    role: "student",
  };

  mockUsers.push({ ...newUser, password });
  return newUser;
};

// Logout (clear token)
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Get current user from localStorage
export const getCurrentUser = () => {
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
};

// Save user to localStorage
export const saveUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("token", "mock-jwt-token-" + user.id);
};
