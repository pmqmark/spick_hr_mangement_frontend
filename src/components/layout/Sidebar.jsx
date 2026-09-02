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

  const [attendanceOpen, setAttendanceOpen] = useState(attendanceActive);

  // =========================
  // BRANCH & VENUE MANAGEMENT
  // =========================

  const branchVenueActive =
    location.pathname.startsWith("/branches") ||
    location.pathname.startsWith("/events");

  const [branchVenueOpen, setBranchVenueOpen] = useState(branchVenueActive);

  // =========================
  // EMPLOYEE MANAGEMENT
  // =========================

  const employeeActive = location.pathname.startsWith("/employees");

  const [employeeOpen, setEmployeeOpen] = useState(employeeActive);

  // =========================
  // PAYROLL
  // =========================

  const payrollActive = location.pathname.startsWith("/payroll");

  const [payrollOpen, setPayrollOpen] = useState(payrollActive);

  // =========================
  // UNIFORM & STOCK MANAGEMENT
  // =========================

  const uniformStockActive = location.pathname.startsWith("/uniform-stock");

  const [uniformStockOpen, setUniformStockOpen] = useState(uniformStockActive);

  // =========================
  // CLIENT PORTAL
  // =========================

  const clientPortalActive = location.pathname.startsWith("/client");

  const [clientPortalOpen, setClientPortalOpen] = useState(clientPortalActive);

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

          {/* Mobile Close */}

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
          {/* Section Title */}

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

            <span className="flex-1 text-left">Dashboard</span>
          </NavLink>

          {/* =================================================
              EMPLOYEE MANAGEMENT
          ================================================= */}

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

              <span className="flex-1 text-left">Employee Management</span>
            </div>

            <ChevronDown
              size={17}
              className={`ml-2 shrink-0 transition-transform duration-200 ${
                employeeOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* =========================
              EMPLOYEE SUB MENU
          ========================= */}

          <div
            className={`
              overflow-hidden transition-all duration-200
              ${employeeOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}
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

                <span className="flex-1 text-left">Employees</span>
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

                <span className="flex-1 text-left">Documents</span>
              </NavLink>

              {/* Withdrawals */}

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
                <UserMinus size={16} className="shrink-0" />

                <span className="flex-1 text-left">Withdrawals</span>
              </NavLink>
            </div>
          </div>

          {/* =================================================
              ATTENDANCE
              (SUPER_ADMIN, BRANCH_MANAGER, SUPERVISOR)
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
              onClick={() => setAttendanceOpen(!attendanceOpen)}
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
                <CalendarCheck size={19} className="shrink-0" />

                <span className="flex-1 text-left">Attendance</span>
              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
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
                    ? "max-h-60 opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              <div className="ml-5 border-l border-gray-200 pl-3">
                {/* Overview */}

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
                  <CalendarCheck size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Overview</span>
                </NavLink>

                {/* Regularization */}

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
                  <ClipboardCheck size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Regularization</span>
                </NavLink>

                {/* Geo-Fencing */}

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
                  <MapPin size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Geo-Fencing</span>
                </NavLink>

                {/* Real-Time Attendance */}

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
                  <Clock size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Real-Time Attendance</span>
                </NavLink>
              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              BRANCH & VENUE MANAGEMENT
              (SUPER_ADMIN, BRANCH_MANAGER)
          ================================================= */}

          <RoleComponent
            allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
          >
            <button
              type="button"
              onClick={() => setBranchVenueOpen(!branchVenueOpen)}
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
                <MapPinned size={19} className="shrink-0" />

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
                {/* Branches */}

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
                  <MapPin size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Branches</span>
                </NavLink>

                {/* Events */}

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
                  <CalendarDays size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Events</span>
                </NavLink>
              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              UNIFORM & STOCK MANAGEMENT
          ================================================= */}

          <button
            type="button"
            onClick={() => setUniformStockOpen(!uniformStockOpen)}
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
              <Package size={19} className="shrink-0" />

              <span className="flex-1 text-left">
                Uniform & Stock Management
              </span>
            </div>

            <ChevronDown
              size={17}
              className={`ml-2 shrink-0 transition-transform duration-200 ${
                uniformStockOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* =========================
              UNIFORM & STOCK SUB MENU
          ========================= */}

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
              {/* Stock Management */}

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
                <Package size={16} className="shrink-0" />

                <span className="flex-1 text-left">Stock Management</span>
              </NavLink>

              {/* Uniform Issue */}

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
                <PackagePlus size={16} className="shrink-0" />

                <span className="flex-1 text-left">Uniform Issue</span>
              </NavLink>

              {/* Uniform Return */}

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
                <RotateCcw size={16} className="shrink-0" />

                <span className="flex-1 text-left">Uniform Return</span>
              </NavLink>

              {/* Uniform Recovery */}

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
                <Receipt size={16} className="shrink-0" />

                <span className="flex-1 text-left">Uniform Recovery</span>
              </NavLink>
            </div>
          </div>

          {/* =================================================
              PAYROLL MANAGEMENT
              (SUPER_ADMIN, PAYROLL_EXECUTIVE)
          ================================================= */}

          <RoleComponent
            allowedRoles={[ROLES.SUPER_ADMIN, ROLES.PAYROLL_EXECUTIVE]}
          >
            <button
              type="button"
              onClick={() => setPayrollOpen(!payrollOpen)}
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
                <WalletCards size={19} className="shrink-0" />

                <span className="flex-1 text-left">Payroll</span>
              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  payrollOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* =========================
                PAYROLL SUB MENU
            ========================= */}

            <div
              className={`
                overflow-hidden transition-all duration-200
                ${payrollOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
              `}
            >
              <div className="ml-5 border-l border-gray-200 pl-3">
                {/* Payroll Dashboard */}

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
                  <LayoutDashboard size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Payroll Dashboard</span>
                </NavLink>

                {/* Payroll Processing */}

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
                  <Calculator size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Payroll Processing</span>
                </NavLink>

                {/* Salary Deductions */}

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
                  <MinusCircle size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Salary Deductions</span>
                </NavLink>

                {/* PF & ESI */}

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
                  <Landmark size={16} className="shrink-0" />

                  <span className="flex-1 text-left">PF & ESI</span>
                </NavLink>

                {/* Payroll Reports */}

                <NavLink
                  to="/payroll/reports"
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
                  <FileText size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Payroll Reports</span>
                </NavLink>
              </div>
            </div>
          </RoleComponent>

          {/* =================================================
              CLIENT PORTAL
              (SUPER_ADMIN, CLIENT)
          ================================================= */}

          <RoleComponent allowedRoles={[ROLES.SUPER_ADMIN, ROLES.CLIENT]}>
            <button
              type="button"
              onClick={() => setClientPortalOpen(!clientPortalOpen)}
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
                <Users size={19} className="shrink-0" />

                <span className="flex-1 text-left">Client Portal</span>
              </div>

              <ChevronDown
                size={17}
                className={`ml-2 shrink-0 transition-transform duration-200 ${
                  clientPortalOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* =========================
                CLIENT PORTAL SUB MENU
            ========================= */}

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
                {/* Dashboard */}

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
                  <LayoutDashboard size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Dashboard</span>
                </NavLink>

                {/* Deployed Employees */}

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
                  <Users size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Deployed Employees</span>
                </NavLink>

                {/* Attendance Verification */}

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
                  <ClipboardCheck size={16} className="shrink-0" />

                  <span className="flex-1 text-left">
                    Attendance Verification
                  </span>
                </NavLink>

                {/* Attendance Approval */}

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
                  <CheckCircle2 size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Attendance Approval</span>
                </NavLink>

                {/* Attendance Reports */}

                <NavLink
                  to="/client/reports"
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

                  <span className="flex-1 text-left">Attendance Reports</span>
                </NavLink>

                {/* Deployment History */}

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
                  <History size={16} className="shrink-0" />

                  <span className="flex-1 text-left">Deployment History</span>
                </NavLink>
              </div>
            </div>
          </RoleComponent>
        </nav>

        {/* =========================
            BOTTOM
        ========================= */}

        <div className="border-t border-gray-200 p-4">
          <p className="text-xs font-medium text-[#C51F32]">4U Solutions</p>

          <p className="mt-1 text-xs text-gray-500">HR Management System</p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;