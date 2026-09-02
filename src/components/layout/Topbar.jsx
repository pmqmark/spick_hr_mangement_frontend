import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  ChevronDown,
  User,
  LogOut,
  Clock,
} from "lucide-react";
import toast from "react-hot-toast";

function Topbar({ onMenuClick }) {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  // =========================
  // CLOCK
  // =========================

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  // =========================
  // GET LOGGED-IN USER ROLE
  // =========================

  const getAuthData = () => {
    try {
      return JSON.parse(localStorage.getItem("auth") || "{}");
    } catch (error) {
      console.error("Invalid authentication data:", error);
      return {};
    }
  };

  const authData = getAuthData();

  // Role is stored inside:
  // auth -> user -> role
  const role = authData?.user?.role || "SUPER_ADMIN";

  // Convert:
  // SUPER_ADMIN -> Super Admin
  // HR_EXECUTIVE -> Hr Executive
  // BRANCH_MANAGER -> Branch Manager
  const formattedRole = role
    .toLowerCase()
    .split("_")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

  // First letter of role
  const roleInitial = formattedRole.charAt(0).toUpperCase();

  // =========================
  // LOGOUT
  // =========================

  const performLogout = () => {
    // Remove authentication data
    localStorage.removeItem("auth");

    toast.success("Logged out successfully");

    navigate("/login");
  };

  const handleLogout = () => {
    toast.custom(
      (t) => (
        <div className="w-[360px] rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
          <p className="text-sm font-semibold text-[#111111]">
            Logout from HR Management?
          </p>

          <p className="mt-1 text-xs text-gray-500">
            You'll need to sign in again to continue.
          </p>

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => toast.dismiss(t.id)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => {
                toast.dismiss(t.id);
                performLogout();
              }}
              className="rounded-lg bg-[#C51F32] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#A91829]"
            >
              Logout
            </button>
          </div>
        </div>
      ),
      {
        duration: 6000,
      }
    );
  };

  // =========================
  // UI
  // =========================

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E5E5E5] bg-white px-4 sm:px-6">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-[#555] transition hover:bg-[#F7F7F7] hover:text-[#C51F32] lg:hidden"
        >
          <Menu size={22} />
        </button>

        {/* Page Title */}
        <div>
          <h2 className="text-lg font-semibold text-[#111111]">
            HR Management
          </h2>

          <p className="hidden text-xs text-[#777] sm:block">
            Workforce Management System
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Clock */}
        <div className="hidden items-center gap-2 text-[#555] sm:flex">
          <Clock size={18} />

          <span className="text-sm font-medium tabular-nums">
            {formattedTime}
          </span>
        </div>

        {/* Divider */}
        <div className="hidden h-8 w-px bg-[#E5E5E5] sm:block" />

        {/* Notification */}
        <button
          type="button"
          className="relative rounded-lg p-2 text-[#555] transition hover:bg-[#FDF1F3] hover:text-[#C51F32]"
        >
          <Bell size={21} />

          {/* Notification Indicator */}
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C51F32]" />
        </button>

        {/* Divider */}
        <div className="hidden h-8 w-px bg-[#E5E5E5] sm:block" />

        {/* User */}
        <div className="group relative">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition hover:bg-[#F7F7F7]"
          >
            {/* Role Avatar */}
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C51F32] text-sm font-semibold text-white">
              {roleInitial}
            </div>

            {/* Role */}
            <div className="hidden text-left sm:block">
              <p className="text-sm font-medium text-[#111111]">
                {formattedRole}
              </p>

              <p className="text-xs text-[#777]">
                Role
              </p>
            </div>

            <ChevronDown
              size={16}
              className="hidden text-[#777] sm:block"
            />
          </button>

          {/* Profile Dropdown */}
          <div className="invisible absolute right-0 top-full mt-2 w-52 translate-y-1 rounded-xl border border-[#E5E5E5] bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
            {/* Profile */}
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#333] transition hover:bg-[#F7F7F7] hover:text-[#C51F32]"
            >
              <User size={18} />
              Profile
            </button>

            <div className="my-1 border-t border-[#EEEEEE]" />

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#C51F32] transition hover:bg-[#FDF1F3]"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
