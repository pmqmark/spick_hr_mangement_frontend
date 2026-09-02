import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select a role");
      return;
    }
    const dummyAuthData = {
      accessToken: "dummy-access-token-12345",

      user: {
        id: 1024,
        name: "Demo User",
        role: role,
      },
    };

    // Store dummy authentication data
    localStorage.setItem(
      "auth",
      JSON.stringify(dummyAuthData)
    );

    // Navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        {/* Logo / Title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            4U HR
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            HR Management System
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-1 focus:ring-green-600"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-1 focus:ring-green-600"
            />
          </div>

          {/* Role */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Select Role
            </label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-green-600 focus:ring-1 focus:ring-green-600"
            >
              <option value="">Select your role</option>

              <option value="SUPER_ADMIN">
                Super Admin
              </option>

              <option value="BRANCH_MANAGER">
                Branch Manager
              </option>

              <option value="SUPERVISOR">
                Supervisor
              </option>

              <option value="HR_EXECUTIVE">
                HR Executive
              </option>

              <option value="PAYROLL_EXECUTIVE">
                Payroll Executive
              </option>

              <option value="STORE_MANAGER">
                Store Manager
              </option>

              <option value="CLIENT">
                Client
              </option>

              <option value="EMPLOYEE">
                Employee
              </option>
            </select>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            Login
          </button>
        </form>

        {/* Temporary UI note */}
        <p className="mt-6 text-center text-xs text-gray-400">
          Role selection is temporary for UI development
        </p>
      </div>
    </div>
  );
}

export default Login;
