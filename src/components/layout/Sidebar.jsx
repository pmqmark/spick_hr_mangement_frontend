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
  Users,
  FileText,
  UserMinus,
  Clock,
  WalletCards,
  Calculator,
  MinusCircle,
  Landmark,
  Package,
  PackagePlus,
  RotateCcw,
  Receipt,
  CheckCircle2,
  History,
  BarChart3,
} from "lucide-react";

import logo from "../../assets/logo.jpeg";
import RoleComponent from "../common/RoleComponent";
import { ROLES } from "../common/Roles";

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  // =========================
  // ATTENDANCE
  // =========================

  const attendanceActive = location.pathname.startsWith("/attendance");

  const [attendanceOpen, setAttendanceOpen] =
    useState(attendanceActive);

  // =========================
  // BRANCH & VENUE
  // =========================

  const branchVenueActive =
    location.pathname.startsWith("/branches") ||
    location.pathname.startsWith("/events");

  const [branchVenueOpen, setBranchVenueOpen] =
    useState(branchVenueActive);

  // =========================
  // EMPLOYEE MANAGEMENT
  // =========================

  const employeeActive =
    location.pathname.startsWith("/employees");

  const [employeeOpen, setEmployeeOpen] =
    useState(employeeActive);

  // =========================
  // PAYROLL
  // =========================

  const payrollActive =
    location.pathname.startsWith("/payroll");

  const [payrollOpen, setPayrollOpen] =
    useState(payrollActive);

  // =========================
  // UNIFORM & STOCK
  // =========================

  const uniformStockActive =
    location.pathname.startsWith("/uniform-stock");

  const [uniformStockOpen, setUniformStockOpen] =
    useState(uniformStockActive);

  // =========================
  // CLIENT PORTAL
  // =========================

  const clientPortalActive =
    location.pathname.startsWith("/client");

  const [clientPortalOpen, setClientPortalOpen] =
    useState(clientPortalActive);

  // =========================
  // REPORTS
  // =========================

  const reportsActive =
    location.pathname.startsWith("/reports");

  const [reportsOpen, setReportsOpen] =
    useState(reportsActive);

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

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside
        className={`
          fixed left-0 top-0 z-50
          flex h-screen w-64 flex-col
          border-r border-gray-200
          bg-white text-[#111111]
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

          <button
            type="button"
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

          <p className="mb-4 px-4 text-xs font-medium uppercase tracking-wide text-gray-500">
            Main Menu
          </p>

          {/* =================================================
              DASHBOARD
          ================================================= */}

          <NavLink
            to="/dashboard"
            onClick={onClose}
            className={({ isActive }) =>
              `
                mb-2 flex w-full items-center gap-3
                rounded-lg px-4 py-3
                text-left text-sm font-medium
                transition
                ${
                  isActive
                    ? "bg-[#C51F32] text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                }
              `
            }
          >
            <LayoutDashboard size={19} className="shrink-0" />

            <span className="flex-1 text-left">
              Dashboard
            </span>
          </NavLink>

          {/* =================================================
              EMPLOYEE MANAGEMENT
              SUPER ADMIN / BRANCH MANAGER / HR EXECUTIVE
          ================================================= */}

          <RoleComponent
            allowedRoles={[
              ROLES.SUPER_ADMIN,
              ROLES.BRANCH_MANAGER,
              ROLES.HR_EXECUTIVE,
            ]}
          >
            <button
              type="button"
              onClick={() => setEmployeeOpen(!employeeOpen)}
              className={`
                mb-1 flex w-full items-center justify-between
                rounded-lg px-4 py-3
                text-left text-sm font-medium
                transition
                ${
                  employeeActive
                    ? "bg-[#C51F32] text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                }
              `}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 text-left">

                <Users size={19} className="shrink-0" />

                <span className="flex-1 text-left">
                  Employee Management
                </span>

              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  employeeOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* EMPLOYEE SUB MENU */}

            <div
              className={`
                overflow-hidden transition-all duration-200
                ${
                  employeeOpen
                    ? "max-h-60 opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              <div className="ml-5 border-l border-gray-200 pl-3">

                {/* Employees */}

                <NavLink
                  to="/employees"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <Users size={16} className="shrink-0" />

                  <span className="flex-1 text-left">
                    Employees
                  </span>
                </NavLink>

                {/* Documents */}

                <NavLink
                  to="/employees/documents"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <FileText size={16} className="shrink-0" />

                  <span className="flex-1 text-left">
                    Documents
                  </span>
                </NavLink>

                {/* Withdrawals */}

                <RoleComponent
                  allowedRoles={[
                    ROLES.SUPER_ADMIN,
                    ROLES.HR_EXECUTIVE,
                  ]}
                >
                  <NavLink
                    to="/employees/withdrawals"
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                        flex items-center gap-2
                        rounded-lg px-3 py-2.5
                        text-left text-sm transition
                        ${
                          isActive
                            ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                        }
                      `
                    }
                  >
                    <UserMinus
                      size={16}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-left">
                      Withdrawals
                    </span>
                  </NavLink>
                </RoleComponent>

              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              ATTENDANCE
              SUPER ADMIN / BRANCH MANAGER / SUPERVISOR
          ================================================= */}

          <RoleComponent
            allowedRoles={[
              ROLES.SUPER_ADMIN,
              ROLES.BRANCH_MANAGER,
              ROLES.SUPERVISOR,
            ]}
          >
            <button
              type="button"
              onClick={() =>
                setAttendanceOpen(!attendanceOpen)
              }
              className={`
                mb-1 flex w-full items-center justify-between
                rounded-lg px-4 py-3
                text-left text-sm font-medium
                transition
                ${
                  attendanceActive
                    ? "bg-[#C51F32] text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                }
              `}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 text-left">

                <CalendarCheck
                  size={19}
                  className="shrink-0"
                />

                <span className="flex-1 text-left">
                  Attendance
                </span>

              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  attendanceOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* ATTENDANCE SUB MENU */}

            <div
              className={`
                overflow-hidden transition-all duration-200
                ${
                  attendanceOpen
                    ? "max-h-60 opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              <div className="ml-5 border-l border-gray-200 pl-3">

                <NavLink
                  to="/attendance"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <CalendarCheck
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Overview
                  </span>
                </NavLink>

                <NavLink
                  to="/attendance/regularization"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <ClipboardCheck
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Regularization
                  </span>
                </NavLink>

                <NavLink
                  to="/attendance/geofence"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <MapPin
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Geo-Fencing
                  </span>
                </NavLink>

                <NavLink
                  to="/attendance/realtime"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <Clock
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Real-Time Attendance
                  </span>
                </NavLink>

              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              BRANCH & VENUE MANAGEMENT
              SUPER ADMIN / BRANCH MANAGER
          ================================================= */}

          <RoleComponent
            allowedRoles={[
              ROLES.SUPER_ADMIN,
              ROLES.BRANCH_MANAGER,
            ]}
          >
            <button
              type="button"
              onClick={() =>
                setBranchVenueOpen(!branchVenueOpen)
              }
              className={`
                mt-2 mb-1 flex w-full items-center justify-between
                rounded-lg px-4 py-3
                text-left text-sm font-medium
                transition
                ${
                  branchVenueActive
                    ? "bg-[#C51F32] text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                }
              `}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 text-left">

                <MapPinned
                  size={19}
                  className="shrink-0"
                />

                <span className="flex-1 text-left">
                  Branch & Venue Management
                </span>

              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  branchVenueOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* BRANCH & VENUE SUB MENU */}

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

                <NavLink
                  to="/branches"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <MapPin
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Branches
                  </span>
                </NavLink>

                <NavLink
                  to="/events"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <CalendarDays
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Events
                  </span>
                </NavLink>

              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              UNIFORM & STOCK MANAGEMENT
              SUPER ADMIN / STORE MANAGER
          ================================================= */}

          <RoleComponent
            allowedRoles={[
              ROLES.SUPER_ADMIN,
              ROLES.STORE_MANAGER,
            ]}
          >
            <button
              type="button"
              onClick={() =>
                setUniformStockOpen(!uniformStockOpen)
              }
              className={`
                mt-2 mb-1 flex w-full items-center justify-between
                rounded-lg px-4 py-3
                text-left text-sm font-medium
                transition
                ${
                  uniformStockActive
                    ? "bg-[#C51F32] text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                }
              `}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 text-left">

                <Package
                  size={19}
                  className="shrink-0"
                />

                <span className="flex-1 text-left">
                  Uniform & Stock Management
                </span>

              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  uniformStockOpen
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>

            {/* UNIFORM SUB MENU */}

            <div
              className={`
                overflow-hidden transition-all duration-200
                ${
                  uniformStockOpen
                    ? "max-h-72 opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              <div className="ml-5 border-l border-gray-200 pl-3">

                <NavLink
                  to="/uniform-stock"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <Package
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Stock Management
                  </span>
                </NavLink>

                <NavLink
                  to="/uniform-stock/issue"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <PackagePlus
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Uniform Issue
                  </span>
                </NavLink>

                <NavLink
                  to="/uniform-stock/return"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <RotateCcw
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Uniform Return
                  </span>
                </NavLink>

                <NavLink
                  to="/uniform-stock/recovery"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <Receipt
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Uniform Recovery
                  </span>
                </NavLink>

              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              PAYROLL
              SUPER ADMIN / PAYROLL EXECUTIVE
          ================================================= */}

          <RoleComponent
            allowedRoles={[
              ROLES.SUPER_ADMIN,
              ROLES.PAYROLL_EXECUTIVE,
            ]}
          >
            <button
              type="button"
              onClick={() =>
                setPayrollOpen(!payrollOpen)
              }
              className={`
                mt-2 mb-1 flex w-full items-center justify-between
                rounded-lg px-4 py-3
                text-left text-sm font-medium
                transition
                ${
                  payrollActive
                    ? "bg-[#C51F32] text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                }
              `}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 text-left">

                <WalletCards
                  size={19}
                  className="shrink-0"
                />

                <span className="flex-1 text-left">
                  Payroll
                </span>

              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  payrollOpen
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>

            {/* PAYROLL SUB MENU */}

            <div
              className={`
                overflow-hidden transition-all duration-200
                ${
                  payrollOpen
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              <div className="ml-5 border-l border-gray-200 pl-3">

                <NavLink
                  to="/payroll"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <LayoutDashboard
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Payroll Dashboard
                  </span>
                </NavLink>

                <NavLink
                  to="/payroll/processing"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <Calculator
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Payroll Processing
                  </span>
                </NavLink>

                <NavLink
                  to="/payroll/deductions"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <MinusCircle
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Salary Deductions
                  </span>
                </NavLink>

                <NavLink
                  to="/payroll/statutory"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <Landmark
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    PF & ESI
                  </span>
                </NavLink>


              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              CLIENT PORTAL
              SUPER ADMIN / CLIENT
          ================================================= */}

          <RoleComponent
            allowedRoles={[
              ROLES.SUPER_ADMIN,
              ROLES.CLIENT,
            ]}
          >
            <button
              type="button"
              onClick={() =>
                setClientPortalOpen(!clientPortalOpen)
              }
              className={`
                mt-2 mb-1 flex w-full items-center justify-between
                rounded-lg px-4 py-3
                text-left text-sm font-medium
                transition
                ${
                  clientPortalActive
                    ? "bg-[#C51F32] text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                }
              `}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 text-left">

                <Users
                  size={19}
                  className="shrink-0"
                />

                <span className="flex-1 text-left">
                  Client Portal
                </span>

              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  clientPortalOpen
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>

            {/* CLIENT PORTAL SUB MENU */}

            <div
              className={`
                overflow-hidden transition-all duration-200
                ${
                  clientPortalOpen
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              <div className="ml-5 border-l border-gray-200 pl-3">

                <NavLink
                  to="/client"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <LayoutDashboard
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Dashboard
                  </span>
                </NavLink>

                <NavLink
                  to="/client/employees"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <Users
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Deployed Employees
                  </span>
                </NavLink>

                <NavLink
                  to="/client/attendance"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <ClipboardCheck
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Attendance Verification
                  </span>
                </NavLink>

                <NavLink
                  to="/client/approval"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <CheckCircle2
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Attendance Approval
                  </span>
                </NavLink>

                

                <NavLink
                  to="/client/history"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <History
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Deployment History
                  </span>
                </NavLink>

              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              REPORTS & ANALYTICS
          ================================================= */}

          <RoleComponent
            allowedRoles={[
              ROLES.SUPER_ADMIN,
              ROLES.BRANCH_MANAGER,
              ROLES.SUPERVISOR,
              ROLES.HR_EXECUTIVE,
              ROLES.PAYROLL_EXECUTIVE,
              ROLES.STORE_MANAGER,
              ROLES.CLIENT,
            ]}
          >
            <button
              type="button"
              onClick={() =>
                setReportsOpen(!reportsOpen)
              }
              className={`
                mt-2 mb-1 flex w-full items-center justify-between
                rounded-lg px-4 py-3
                text-left text-sm font-medium
                transition
                ${
                  reportsActive
                    ? "bg-[#C51F32] text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                }
              `}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">

                <BarChart3
                  size={19}
                  className="shrink-0"
                />

                <span className="flex-1 text-left">
                  Reports
                </span>

              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  reportsOpen
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>

            {/* REPORTS SUB MENU */}

            <div
              className={`
                overflow-hidden transition-all duration-200
                ${
                  reportsOpen
                    ? "max-h-[500px] opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              <div className="ml-5 border-l border-gray-200 pl-3">

                {/* Reports Dashboard */}

                <NavLink
                  to="/reports"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      mb-1 flex items-center gap-2
                      rounded-lg px-3 py-2.5
                      text-left text-sm transition
                      ${
                        isActive
                          ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                      }
                    `
                  }
                >
                  <LayoutDashboard
                    size={16}
                    className="shrink-0"
                  />

                  <span className="flex-1 text-left">
                    Reports Dashboard
                  </span>
                </NavLink>

                {/* Employee Reports */}

                <RoleComponent
                  allowedRoles={[
                    ROLES.SUPER_ADMIN,
                    ROLES.BRANCH_MANAGER,
                    ROLES.HR_EXECUTIVE,
                  ]}
                >
                  <NavLink
                    to="/reports/employees"
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                        mb-1 flex items-center gap-2
                        rounded-lg px-3 py-2.5
                        text-left text-sm transition
                        ${
                          isActive
                            ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                        }
                      `
                    }
                  >
                    <Users
                      size={16}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-left">
                      Employee Reports
                    </span>
                  </NavLink>
                </RoleComponent>

                {/* Attendance Reports */}

                <RoleComponent
                  allowedRoles={[
                    ROLES.SUPER_ADMIN,
                    ROLES.BRANCH_MANAGER,
                    ROLES.SUPERVISOR,
                    ROLES.CLIENT,
                  ]}
                >
                  <NavLink
                    to="/reports/attendance"
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                        mb-1 flex items-center gap-2
                        rounded-lg px-3 py-2.5
                        text-left text-sm transition
                        ${
                          isActive
                            ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                        }
                      `
                    }
                  >
                    <CalendarCheck
                      size={16}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-left">
                      Attendance Reports
                    </span>
                  </NavLink>
                </RoleComponent>

                {/* Deployment Reports */}

                <RoleComponent
                  allowedRoles={[
                    ROLES.SUPER_ADMIN,
                    ROLES.BRANCH_MANAGER,
                    ROLES.SUPERVISOR,
                  ]}
                >
                  <NavLink
                    to="/reports/deployment"
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                        mb-1 flex items-center gap-2
                        rounded-lg px-3 py-2.5
                        text-left text-sm transition
                        ${
                          isActive
                            ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                        }
                      `
                    }
                  >
                    <MapPinned
                      size={16}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-left">
                      Deployment Reports
                    </span>
                  </NavLink>
                </RoleComponent>

                {/* Payroll Reports */}

                <RoleComponent
                  allowedRoles={[
                    ROLES.SUPER_ADMIN,
                    ROLES.PAYROLL_EXECUTIVE,
                  ]}
                >
                  <NavLink
                    to="/reports/payroll"
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                        mb-1 flex items-center gap-2
                        rounded-lg px-3 py-2.5
                        text-left text-sm transition
                        ${
                          isActive
                            ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                        }
                      `
                    }
                  >
                    <WalletCards
                      size={16}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-left">
                      Payroll Reports
                    </span>
                  </NavLink>
                </RoleComponent>

                {/* PF & ESI Reports */}

                <RoleComponent
                  allowedRoles={[
                    ROLES.SUPER_ADMIN,
                    ROLES.PAYROLL_EXECUTIVE,
                  ]}
                >
                  <NavLink
                    to="/reports/statutory"
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                        mb-1 flex items-center gap-2
                        rounded-lg px-3 py-2.5
                        text-left text-sm transition
                        ${
                          isActive
                            ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                        }
                      `
                    }
                  >
                    <Landmark
                      size={16}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-left">
                      PF & ESI Reports
                    </span>
                  </NavLink>
                </RoleComponent>

                {/* Client Reports */}

                <RoleComponent
                  allowedRoles={[
                    ROLES.SUPER_ADMIN,
                    ROLES.CLIENT,
                  ]}
                >
                  <NavLink
                    to="/reports/client"
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                        mb-1 flex items-center gap-2
                        rounded-lg px-3 py-2.5
                        text-left text-sm transition
                        ${
                          isActive
                            ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                        }
                      `
                    }
                  >
                    <Users
                      size={16}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-left">
                      Client Reports
                    </span>
                  </NavLink>
                </RoleComponent>

                {/* Uniform Reports */}

                <RoleComponent
                  allowedRoles={[
                    ROLES.SUPER_ADMIN,
                    ROLES.STORE_MANAGER,
                  ]}
                >
                  <NavLink
                    to="/reports/uniform"
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                        flex items-center gap-2
                        rounded-lg px-3 py-2.5
                        text-left text-sm transition
                        ${
                          isActive
                            ? "bg-[#FDF1F3] font-medium text-[#C51F32]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#111111]"
                        }
                      `
                    }
                  >
                    <Package
                      size={16}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-left">
                      Uniform Reports
                    </span>
                  </NavLink>
                </RoleComponent>

              </div>
            </div>
          </RoleComponent>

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