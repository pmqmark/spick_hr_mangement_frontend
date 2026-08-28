import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck,
  X,
} from "lucide-react";

import logo from "../../assets/logo.jpeg";

const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Attendance",
    path: "/attendance",
    icon: CalendarCheck,
  },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50
          flex h-screen w-64 flex-col
          bg-[#111111] text-white
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-[#2A2A2A] bg-white px-5">
          <img
            src={logo}
            alt="4U Solutions"
            className="h-14 w-auto object-contain"
          />

          {/* Mobile Close */}
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#555] transition hover:bg-[#F3F3F3] hover:text-[#C51F32] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">

          {/* Section Title */}
          <p className="mb-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-[#777]">
            Main Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  flex items-center gap-3 rounded-lg
                  px-4 py-3
                  text-sm font-medium
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-[#C51F32] text-white shadow-md"
                      : "text-[#B8B8B8] hover:bg-[#242424] hover:text-white"
                  }
                  `
                }
              >
                <Icon size={19} strokeWidth={2} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="border-t border-[#2A2A2A] p-4">
          <p className="text-xs text-[#666]">
            4U Solutions
          </p>

          <p className="mt-1 text-[11px] text-[#444]">
            HR Management System
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;