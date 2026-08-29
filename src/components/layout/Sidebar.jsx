import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck,
  ClipboardCheck,
  MapPinned,
  ChevronDown,
  X,
  MapPin,
  CalendarDays,
} from "lucide-react";

import logo from "../../assets/logo.jpeg";

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  // =========================
  // ATTENDANCE
  // =========================

  const attendanceActive =
    location.pathname.startsWith("/attendance");

  const [attendanceOpen, setAttendanceOpen] =
    useState(attendanceActive);

  // =========================
  // BRANCH & VENUE MANAGEMENT
  // =========================

  const branchVenueActive =
    location.pathname.startsWith("/branches") ||
    location.pathname.startsWith("/events");

  const [branchVenueOpen, setBranchVenueOpen] =
    useState(branchVenueActive);

  return (
    <>
      {/* =========================
          MOBILE OVERLAY
      ========================= */}

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50
          flex h-screen w-64 flex-col
          bg-white text-[#111111]
          border-r border-gray-200
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* =========================
            LOGO
        ========================= */}

        <div className="flex h-20 items-center justify-between border-b border-gray-200 px-5">

          <img
            src={logo}
            alt="4U Solutions"
            className="h-14 w-auto object-contain"
          />

          {/* Mobile Close */}

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#C51F32] lg:hidden"
          >
            <X size={20} />
          </button>

        </div>


        {/* =========================
            NAVIGATION
        ========================= */}

        <nav className="flex-1 overflow-y-auto px-4 py-5">

          {/* Section Title */}

          <p className="mb-4 px-4 text-xs font-medium uppercase tracking-wide text-gray-500">
            Main Menu
          </p>


          {/* =========================
              DASHBOARD
          ========================= */}

          <NavLink
            to="/dashboard"
            onClick={onClose}
            className={({ isActive }) =>
              `
              mb-2 flex items-center gap-3 rounded-lg px-4 py-3
              text-sm font-medium transition
              ${
                isActive
                  ? "bg-[#C51F32] text-white shadow-sm"
                  : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
              }
              `
            }
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>


          {/* =========================
              ATTENDANCE
          ========================= */}

          <button
            type="button"
            onClick={() => setAttendanceOpen(!attendanceOpen)}
            className={`
              mb-1 flex w-full items-center justify-between
              rounded-lg px-4 py-3 text-sm font-medium
              transition
              ${
                attendanceActive
                  ? "bg-[#C51F32] text-white shadow-sm"
                  : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
              }
            `}
          >

            <div className="flex items-center gap-3">

              <CalendarCheck size={19} />

              <span>Attendance</span>

            </div>

            <ChevronDown
              size={17}
              className={`transition-transform duration-200 ${
                attendanceOpen ? "rotate-180" : ""
              }`}
            />

          </button>


          {/* =========================
              ATTENDANCE SUB MENU
          ========================= */}

          <div
            className={`
              overflow-hidden transition-all duration-200
              ${
                attendanceOpen
                  ? "max-h-40 opacity-100"
                  : "max-h-0 opacity-0"
              }
            `}
          >

            <div className="ml-5 border-l border-gray-200 pl-3">

              {/* Attendance Overview */}

              <NavLink
                to="/attendance"
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  mb-1 flex items-center gap-2 rounded-lg
                  px-3 py-2.5 text-sm transition
                  ${
                    isActive
                      ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                      : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                  }
                  `
                }
              >
                <CalendarCheck size={16} />
                <span>Overview</span>
              </NavLink>


              {/* Regularization */}

              <NavLink
                to="/attendance/regularization"
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  mb-1 flex items-center gap-2 rounded-lg
                  px-3 py-2.5 text-sm transition
                  ${
                    isActive
                      ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                      : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                  }
                  `
                }
              >
                <ClipboardCheck size={16} />
                <span>Regularization</span>
              </NavLink>


              {/* Geo-Fencing */}

              <NavLink
                to="/attendance/geofence"
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  flex items-center gap-2 rounded-lg
                  px-3 py-2.5 text-sm transition
                  ${
                    isActive
                      ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                      : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                  }
                  `
                }
              >
                <MapPin size={16} />
                <span>Geo-Fencing</span>
              </NavLink>

            </div>

          </div>


          {/* =========================
              BRANCH & VENUE MANAGEMENT
          ========================= */}

          <button
            type="button"
            onClick={() =>
              setBranchVenueOpen(!branchVenueOpen)
            }
            className={`
              mt-2 mb-1 flex w-full items-center justify-between
              rounded-lg px-4 py-3 text-sm font-medium
              transition
              ${
                branchVenueActive
                  ? "bg-[#C51F32] text-white shadow-sm"
                  : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
              }
            `}
          >

            <div className="flex items-center gap-3">

              <MapPinned size={19} />

              <span>Branch & Venue Management</span>

            </div>

            <ChevronDown
              size={17}
              className={`transition-transform duration-200 ${
                branchVenueOpen ? "rotate-180" : ""
              }`}
            />

          </button>


          {/* =========================
              BRANCH & VENUE SUB MENU
          ========================= */}

          <div
            className={`
              overflow-hidden transition-all duration-200
              ${
                branchVenueOpen
                  ? "max-h-40 opacity-100"
                  : "max-h-0 opacity-0"
              }
            `}
          >

            <div className="ml-5 border-l border-gray-200 pl-3">

              {/* =========================
                  BRANCHES
              ========================= */}

              <NavLink
                to="/branches"
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  mb-1 flex items-center gap-2 rounded-lg
                  px-3 py-2.5 text-sm transition
                  ${
                    isActive
                      ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                      : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                  }
                  `
                }
              >

                <MapPin size={16} />

                <span>Branches</span>

              </NavLink>


              {/* =========================
                  EVENTS
              ========================= */}

              <NavLink
                to="/events"
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  flex items-center gap-2 rounded-lg
                  px-3 py-2.5 text-sm transition
                  ${
                    isActive
                      ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                      : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                  }
                  `
                }
              >

                <CalendarDays size={16} />

                <span>Events</span>

              </NavLink>

            </div>

          </div>

        </nav>


        {/* =========================
            BOTTOM
        ========================= */}

        <div className="border-t border-gray-200 p-4">

          <p className="text-xs font-medium text-[#C51F32]">
            4U Solutions
          </p>

          <p className="mt-1 text-xs text-gray-500">
            HR Management System
          </p>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;

