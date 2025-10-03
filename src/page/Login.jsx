import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export const Login = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Admin Static Login
    const adminEmail = "admin@example.com";
    const adminPassword = "admin123";

    if (
      credentials.email === adminEmail &&
      credentials.password === adminPassword
    ) {
      toast.success("✅ Admin Login Successful!");
      sessionStorage.setItem("authToken", "admin-token");
      sessionStorage.setItem("role", "admin");
      setTimeout(() => {
        navigate("/admin"); // 🔹 Admin Dashboard
      }, 1500);
      return;
    }

    // ✅ User Login (from sessionStorage)
    const registeredUser = JSON.parse(sessionStorage.getItem("user"));

    if (!registeredUser) {
      toast.error("❌ No registered user found! Please register first.");
      return;
    }

    if (
      credentials.email === registeredUser.email &&
      credentials.password === registeredUser.password
    ) {
      toast.success("✅ User Login Successful!");
      sessionStorage.setItem("authToken", "user-token");
      sessionStorage.setItem("role", "user");
      setTimeout(() => {
        navigate("/dashboard"); // 🔹 User Dashboard
      }, 1500);
    } else {
      toast.error("❌ Invalid email or password!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

        <label className="block mb-2 text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={credentials.email}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded-md mb-4 focus:outline-none focus:ring focus:ring-blue-300"
        />

        <label className="block mb-2 text-sm font-medium text-gray-700">
          Password
        </label>
        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={credentials.password}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded-md pr-10 focus:outline-none focus:ring focus:ring-blue-300"
          />
          <span
            className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <AiOutlineEyeInvisible size={20} />
            ) : (
              <AiOutlineEye size={20} />
            )}
          </span>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};
