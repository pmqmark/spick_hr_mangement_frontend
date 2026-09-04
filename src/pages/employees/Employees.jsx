// src/pages/employees/Employees.jsx

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Search,
  MoreVertical,
  Users,
  UserPlus,
  UserCheck,
  UserX,
  Pencil,
  Eye,
  Trash2,
  X,
  AlertTriangle,
  Phone,
  Building2,
  CalendarDays,
  Power,
  ClipboardCheck,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getEmployees,
  deleteEmployee,
  updateEmployee,
} from "../../data/employeeData";

const Employees = () => {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);
  const [deleteEmployeeData, setDeleteEmployeeData] =
    useState(null);

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  const filteredEmployees = useMemo(() => {
    const value = search.toLowerCase().trim();

    return employees.filter((employee) => {
      const matchesSearch =
        !value ||
        employee.name?.toLowerCase().includes(value) ||
        employee.employeeCode
          ?.toLowerCase()
          .includes(value) ||
        employee.mobile?.toLowerCase().includes(value) ||
        employee.email?.toLowerCase().includes(value) ||
        employee.branch?.toLowerCase().includes(value) ||
        employee.department?.toLowerCase().includes(value) ||
        employee.designation?.toLowerCase().includes(value);

      const matchesStatus =
        statusFilter === "All" ||
        employee.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [employees, search, statusFilter]);

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const newEmployees = employees.filter((employee) =>
    employee.joiningDate?.includes("2026-08")
  ).length;

  const handleDelete = () => {
    if (!deleteEmployeeData) return;

    const updated = deleteEmployee(
      deleteEmployeeData.id
    );

    setEmployees(updated);
    setDeleteEmployeeData(null);
    setOpenMenu(null);
  };

  const handleToggleStatus = (employee) => {
    const newStatus =
      employee.status === "Active"
        ? "Inactive"
        : "Active";

    const updatedEmployee = updateEmployee(
      employee.id,
      {
        status: newStatus,
      }
    );

    setEmployees((current) =>
      current.map((item) =>
        item.id === updatedEmployee.id
          ? updatedEmployee
          : item
      )
    );

    setOpenMenu(null);
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return date;
    }

    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <DashboardLayout>
      {/* =================================================
          PAGE CONTAINER
      ================================================= */}

      <div className="p-6">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-2xl font-bold text-[#111111]">
              Employee Management
            </h1>

            <p className="mt-1 text-sm text-[#777777]">
              Manage employee records and information.
            </p>
          </div>

          {/* =================================================
              EMPLOYEE ACTIONS
          ================================================= */}

          <div className="flex flex-col gap-2 sm:flex-row">

            {/* APPROVAL REQUESTS */}

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/employees/approval-requests"
                )
              }
              className="flex items-center justify-center gap-2 rounded-lg border border-[#C51F32] bg-white px-4 py-2.5 text-sm font-semibold text-[#C51F32] shadow-sm transition hover:bg-[#FDF1F3]"
            >
              <ClipboardCheck size={18} />
              Approval Requests
            </button>

            {/* ADD EMPLOYEE */}

            <button
              type="button"
              onClick={() =>
                navigate("/employees/add")
              }
              className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
            >
              <Plus size={18} />
              Add Employee
            </button>

          </div>

        </div>

        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <SummaryCard
            label="Total Employees"
            value={totalEmployees}
            icon={<Users size={21} />}
            iconClass="bg-[#FDF1F3] text-[#C51F32]"
          />

          <SummaryCard
            label="Active Employees"
            value={activeEmployees}
            icon={<UserCheck size={21} />}
            iconClass="bg-green-50 text-green-600"
          />

          <SummaryCard
            label="Inactive Employees"
            value={inactiveEmployees}
            icon={<UserX size={21} />}
            iconClass="bg-gray-100 text-gray-600"
          />

          <SummaryCard
            label="New Employees"
            value={newEmployees}
            icon={<UserPlus size={21} />}
            iconClass="bg-orange-50 text-orange-600"
          />

        </div>

        {/* =================================================
            EMPLOYEE TABLE CONTAINER
        ================================================= */}

        <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

          {/* =================================================
              TABLE HEADER / SEARCH / FILTER
          ================================================= */}

          <div className="flex flex-col gap-4 border-b border-[#EEEEEE] p-5 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Employees
              </h2>

              <p className="mt-1 text-xs text-[#777777]">
                View and manage employee records.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              {/* SEARCH */}

              <div className="relative w-full sm:w-80">

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search employees..."
                  className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

              </div>

              {/* STATUS FILTER */}

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="rounded-lg border border-[#DDDDDD] bg-white px-3 py-2.5 text-sm text-[#555555] outline-none focus:border-[#C51F32]"
              >
                <option value="All">
                  All Status
                </option>

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>
              </select>

            </div>

          </div>

          {/* =================================================
              TABLE
          ================================================= */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1100px]">

              <thead>

                <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Employee
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Contact
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Branch
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Designation
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Joining Date
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Status
                  </th>

                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredEmployees.length === 0 ? (

                  <tr>

                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center"
                    >

                      <Users
                        size={35}
                        className="mx-auto mb-3 text-gray-300"
                      />

                      <p className="text-sm font-medium text-[#555555]">
                        No employees found
                      </p>

                      <p className="mt-1 text-xs text-[#999999]">
                        Try changing your search or filter.
                      </p>

                    </td>

                  </tr>

                ) : (

                  filteredEmployees.map((employee) => (

                    <tr
                      key={employee.id}
                      className="border-b border-[#F0F0F0] transition hover:bg-[#FCFCFC]"
                    >

                      {/* =================================================
                          EMPLOYEE
                      ================================================= */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDF1F3] text-sm font-semibold text-[#C51F32]">
                            {employee.name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <div>

                            <p className="text-sm font-semibold text-[#222222]">
                              {employee.name}
                            </p>

                            <p className="mt-0.5 text-xs text-[#888888]">
                              {employee.employeeCode ||
                                "No employee code"}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* =================================================
                          CONTACT
                      ================================================= */}

                      <td className="px-5 py-4">

                        <div className="space-y-1">

                          <p className="flex items-center gap-1.5 text-sm text-[#555555]">

                            <Phone
                              size={14}
                              className="text-[#999999]"
                            />

                            {employee.mobile || "-"}

                          </p>

                          <p className="text-xs text-[#999999]">
                            {employee.email || "-"}
                          </p>

                        </div>

                      </td>

                      {/* =================================================
                          BRANCH
                      ================================================= */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-2">

                          <Building2
                            size={15}
                            className="text-[#999999]"
                          />

                          <p className="text-sm text-[#555555]">
                            {employee.branch || "-"}
                          </p>

                        </div>

                      </td>

                      {/* =================================================
                          DESIGNATION
                      ================================================= */}

                      <td className="px-5 py-4">

                        <p className="text-sm font-medium text-[#333333]">
                          {employee.designation || "-"}
                        </p>

                        <p className="mt-0.5 text-xs text-[#999999]">
                          {employee.department || "-"}
                        </p>

                      </td>

                      {/* =================================================
                          JOINING DATE
                      ================================================= */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-2">

                          <CalendarDays
                            size={15}
                            className="text-[#999999]"
                          />

                          <p className="text-sm text-[#555555]">
                            {formatDate(
                              employee.joiningDate
                            )}
                          </p>

                        </div>

                      </td>

                      {/* =================================================
                          STATUS
                      ================================================= */}

                      <td className="px-5 py-4">

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            employee.status === "Active"
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >

                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              employee.status === "Active"
                                ? "bg-green-500"
                                : "bg-gray-400"
                            }`}
                          />

                          {employee.status}

                        </span>

                      </td>

                      {/* =================================================
                          ACTIONS
                      ================================================= */}

                      <td className="relative px-5 py-4 text-right">

                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenu(
                              openMenu === employee.id
                                ? null
                                : employee.id
                            )
                          }
                          className="rounded-lg p-2 text-[#777777] transition hover:bg-[#F5F5F5] hover:text-[#C51F32]"
                        >
                          <MoreVertical size={18} />
                        </button>

                        {openMenu === employee.id && (

                          <div className="absolute right-5 top-12 z-50 w-48 rounded-lg border border-[#E5E5E5] bg-white p-1.5 text-left shadow-xl">

                            {/* VIEW */}

                            <button
                              type="button"
                              onClick={() => {
                                navigate(
                                  `/employees/${employee.id}`
                                );

                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] hover:bg-[#F7F7F7]"
                            >
                              <Eye size={16} />
                              View Employee
                            </button>

                            {/* EDIT */}

                            <button
                              type="button"
                              onClick={() => {
                                navigate(
                                  `/employees/${employee.id}/edit`
                                );

                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] hover:bg-[#F7F7F7]"
                            >
                              <Pencil size={16} />
                              Edit
                            </button>

                            {/* ACTIVATE / DEACTIVATE */}

                            <button
                              type="button"
                              onClick={() =>
                                handleToggleStatus(
                                  employee
                                )
                              }
                              className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm ${
                                employee.status === "Active"
                                  ? "text-orange-600 hover:bg-orange-50"
                                  : "text-green-600 hover:bg-green-50"
                              }`}
                            >
                              <Power size={16} />

                              {employee.status === "Active"
                                ? "Deactivate"
                                : "Activate"}
                            </button>

                            {/* DELETE */}

                            <button
                              type="button"
                              onClick={() => {
                                setDeleteEmployeeData(
                                  employee
                                );

                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#C51F32] hover:bg-[#FDF1F3]"
                            >
                              <Trash2 size={16} />
                              Delete
                            </button>

                          </div>

                        )}

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

        {/* =================================================
            DELETE MODAL
        ================================================= */}

        {deleteEmployeeData && (

          <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 px-4"
            onClick={(event) => {
              if (
                event.target ===
                event.currentTarget
              ) {
                setDeleteEmployeeData(null);
              }
            }}
          >

            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">

              {/* MODAL TOP */}

              <div className="flex items-start justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <AlertTriangle size={22} />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setDeleteEmployeeData(null)
                  }
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                >
                  <X size={19} />
                </button>

              </div>

              {/* CONTENT */}

              <div className="mt-4">

                <h2 className="text-lg font-semibold text-[#111111]">
                  Delete Employee?
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">

                  Are you sure you want to delete{" "}

                  <span className="font-semibold text-gray-700">
                    {deleteEmployeeData.name}
                  </span>
                  ?

                </p>

                <p className="mt-2 text-xs text-gray-400">
                  This action cannot be undone.
                </p>

              </div>

              {/* BUTTONS */}

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() =>
                    setDeleteEmployeeData(null)
                  }
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A91829]"
                >
                  <Trash2 size={17} />
                  Delete Employee
                </button>

              </div>

            </div>

          </div>

        )}

      </div>
    </DashboardLayout>
  );
};

// =====================================================
// SUMMARY CARD
// =====================================================

function SummaryCard({
  label,
  value,
  icon,
  iconClass,
}) {
  return (
    <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-[#777777]">
            {label}
          </p>

          <p className="mt-2 text-2xl font-bold text-[#111111]">
            {value}
          </p>

        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg ${iconClass}`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

export default Employees;