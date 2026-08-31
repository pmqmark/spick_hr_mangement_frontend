import React, { useState } from "react";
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
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

// =====================================================
// DUMMY EMPLOYEE DATA
// =====================================================

const initialEmployees = [
  {
    id: 1,
    code: "KOC-SEC-26-001",
    name: "Arun Kumar",
    mobile: "9876543210",
    email: "arun.kumar@example.com",
    branch: "Kochi",
    department: "Security",
    designation: "Security Guard",
    joiningDate: "10 Aug 2026",
    status: "Active",
  },
  {
    id: 2,
    code: "KOC-SEC-26-002",
    name: "Rahul Raj",
    mobile: "9876543211",
    email: "rahul.raj@example.com",
    branch: "Kochi",
    department: "Security",
    designation: "Security Supervisor",
    joiningDate: "08 Aug 2026",
    status: "Active",
  },
  {
    id: 3,
    code: "TSR-SEC-26-001",
    name: "Vishnu Prasad",
    mobile: "9876543212",
    email: "vishnu.prasad@example.com",
    branch: "Thrissur",
    department: "Security",
    designation: "Security Guard",
    joiningDate: "05 Aug 2026",
    status: "Active",
  },
  {
    id: 4,
    code: "CLT-SEC-26-001",
    name: "Suresh Kumar",
    mobile: "9876543213",
    email: "suresh.kumar@example.com",
    branch: "Calicut",
    department: "Security",
    designation: "Security Guard",
    joiningDate: "01 Aug 2026",
    status: "Active",
  },
  {
    id: 5,
    code: "TVM-SEC-26-001",
    name: "Anil Raj",
    mobile: "9876543214",
    email: "anil.raj@example.com",
    branch: "Trivandrum",
    department: "Security",
    designation: "Security Guard",
    joiningDate: "28 Jul 2026",
    status: "Inactive",
  },
];

// =====================================================
// EMPLOYEES COMPONENT
// =====================================================

function Employees() {
  const navigate = useNavigate();

  // Employee state
  const [employees, setEmployees] = useState(initialEmployees);

  // Search state
  const [search, setSearch] = useState("");

  // Action menu state
  const [openMenu, setOpenMenu] = useState(null);

  // Delete confirmation state
  const [deleteEmployee, setDeleteEmployee] = useState(null);

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredEmployees = employees.filter((employee) => {
    const searchValue = search.toLowerCase();

    return (
      employee.name.toLowerCase().includes(searchValue) ||
      employee.code.toLowerCase().includes(searchValue) ||
      employee.mobile.toLowerCase().includes(searchValue) ||
      employee.email.toLowerCase().includes(searchValue) ||
      employee.branch.toLowerCase().includes(searchValue) ||
      employee.department.toLowerCase().includes(searchValue) ||
      employee.designation.toLowerCase().includes(searchValue)
    );
  });

  // =====================================================
  // ACTIVATE / DEACTIVATE EMPLOYEE
  // =====================================================

  const handleToggleStatus = (employeeId) => {
    setEmployees((previousEmployees) =>
      previousEmployees.map((employee) =>
        employee.id === employeeId
          ? {
              ...employee,
              status:
                employee.status === "Active" ? "Inactive" : "Active",
            }
          : employee
      )
    );

    setOpenMenu(null);
  };

  // =====================================================
  // DELETE EMPLOYEE
  // =====================================================

  const handleDeleteEmployee = () => {
    if (!deleteEmployee) return;

    setEmployees((previousEmployees) =>
      previousEmployees.filter(
        (employee) => employee.id !== deleteEmployee.id
      )
    );

    setDeleteEmployee(null);
    setOpenMenu(null);
  };

  // =====================================================
  // SUMMARY DATA
  // =====================================================

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const newEmployees = employees.filter((employee) => {
    return employee.joiningDate.includes("Aug 2026");
  }).length;

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h1 className="text-2xl font-bold text-[#111111]">
            Employee Management
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Manage employee records, onboarding and employment details.
          </p>

        </div>

        {/* Add Employee */}

        <button
          type="button"
          onClick={() => navigate("/employees/add")}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
        >

          <Plus size={18} />

          Add Employee

        </button>

      </div>


      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Total Employees */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Total Employees
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {totalEmployees}
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">

              <Users size={21} />

            </div>

          </div>

        </div>


        {/* Active Employees */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Active Employees
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {activeEmployees}
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-600">

              <UserCheck size={21} />

            </div>

          </div>

        </div>


        {/* Inactive Employees */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Inactive Employees
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {inactiveEmployees}
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-gray-500">

              <UserX size={21} />

            </div>

          </div>

        </div>


        {/* New Employees */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                New Employees
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {newEmployees}
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">

              <UserPlus size={21} />

            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          EMPLOYEE TABLE CARD
      ================================================= */}

      <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* =================================================
            TABLE HEADER
        ================================================= */}

        <div className="flex flex-col gap-4 border-b border-[#EEEEEE] p-5 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-base font-semibold text-[#111111]">
              Employees
            </h2>

            <p className="mt-1 text-xs text-[#777777]">
              View and manage all employee records.
            </p>

          </div>


          {/* Search */}

          <div className="relative w-full sm:w-80">

            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employees..."
              className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            />

          </div>

        </div>


        {/* =================================================
            TABLE
        ================================================= */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1100px]">

            <thead>

              <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                {/* Employee */}

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Employee
                </th>

                {/* Employee Code */}

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Employee Code
                </th>

                {/* Contact */}

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Contact
                </th>

                {/* Branch */}

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Branch
                </th>

                {/* Designation */}

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Designation
                </th>

                {/* Joining Date */}

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Joining Date
                </th>

                {/* Status */}

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Status
                </th>

                {/* Actions */}

                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Actions
                </th>

              </tr>

            </thead>


            <tbody>

              {/* =================================================
                  EMPLOYEE ROWS
              ================================================= */}

              {filteredEmployees.map((employee) => (

                <tr
                  key={employee.id}
                  className="border-b border-[#F0F0F0] transition hover:bg-[#FCFCFC]"
                >

                  {/* Employee */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF1F3] text-sm font-semibold text-[#C51F32]">

                        {employee.name
                          .split(" ")
                          .map((name) => name[0])
                          .join("")
                          .slice(0, 2)}

                      </div>

                      <div>

                        <p className="text-sm font-semibold text-[#222222]">
                          {employee.name}
                        </p>

                        <p className="mt-0.5 text-xs text-[#888888]">
                          {employee.email}
                        </p>

                      </div>

                    </div>

                  </td>


                  {/* Employee Code */}

                  <td className="px-5 py-4">

                    <span className="rounded-md bg-[#F5F5F5] px-2.5 py-1 text-xs font-semibold text-[#555555]">
                      {employee.code}
                    </span>

                  </td>


                  {/* Contact */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <Phone
                        size={15}
                        className="text-[#999999]"
                      />

                      <p className="text-sm text-[#333333]">
                        {employee.mobile}
                      </p>

                    </div>

                  </td>


                  {/* Branch */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <Building2
                        size={15}
                        className="text-[#999999]"
                      />

                      <p className="text-sm text-[#333333]">
                        {employee.branch}
                      </p>

                    </div>

                  </td>


                  {/* Designation */}

                  <td className="px-5 py-4">

                    <div>

                      <p className="text-sm font-medium text-[#333333]">
                        {employee.designation}
                      </p>

                      <p className="mt-0.5 text-xs text-[#888888]">
                        {employee.department}
                      </p>

                    </div>

                  </td>


                  {/* Joining Date */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <CalendarDays
                        size={15}
                        className="text-[#999999]"
                      />

                      <p className="text-sm text-[#555555]">
                        {employee.joiningDate}
                      </p>

                    </div>

                  </td>


                  {/* Status */}

                  <td className="px-5 py-4">

                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        employee.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {employee.status}
                    </span>

                  </td>


                  {/* Actions */}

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


                    {/* =================================================
                        ACTION MENU
                    ================================================= */}

                    {openMenu === employee.id && (

                      <div className="absolute right-5 top-12 z-20 w-44 rounded-lg border border-[#E5E5E5] bg-white p-1.5 text-left shadow-lg">

                        {/* View */}

                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(`/employees/${employee.id}`);
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] transition hover:bg-[#F7F7F7]"
                        >

                          <Eye size={16} />

                          View

                        </button>


                        {/* Edit */}

                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(
                              `/employees/${employee.id}/edit`
                            );
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] transition hover:bg-[#F7F7F7]"
                        >

                          <Pencil size={16} />

                          Edit

                        </button>


                        {/* =================================================
                            ACTIVATE / DEACTIVATE
                        ================================================= */}

                        <button
                          type="button"
                          onClick={() =>
                            handleToggleStatus(employee.id)
                          }
                          className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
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


                        {/* Delete */}

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteEmployee(employee);
                            setOpenMenu(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#C51F32] transition hover:bg-[#FDF1F3]"
                        >

                          <Trash2 size={16} />

                          Delete

                        </button>

                      </div>

                    )}

                  </td>

                </tr>

              ))}


              {/* =================================================
                  NO RESULTS
              ================================================= */}

              {filteredEmployees.length === 0 && (

                <tr>

                  <td
                    colSpan="8"
                    className="px-5 py-12 text-center"
                  >

                    <div className="flex flex-col items-center">

                      <Users
                        size={35}
                        className="mb-3 text-gray-300"
                      />

                      <p className="text-sm font-medium text-[#555555]">
                        No employees found
                      </p>

                      <p className="mt-1 text-xs text-[#999999]">
                        Try changing your search.
                      </p>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* =================================================
          DELETE CONFIRMATION MODAL
      ================================================= */}

      {deleteEmployee && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            {/* Top */}

            <div className="flex items-start justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">

                <AlertTriangle size={22} />

              </div>

              <button
                type="button"
                onClick={() => setDeleteEmployee(null)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >

                <X size={19} />

              </button>

            </div>


            {/* Content */}

            <div className="mt-4">

              <h2 className="text-lg font-semibold text-[#111111]">
                Delete Employee?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">

                Are you sure you want to delete{" "}

                <span className="font-semibold text-gray-700">
                  {deleteEmployee.name}
                </span>

                ?

              </p>

              <p className="mt-2 text-xs text-gray-400">
                This action cannot be undone.
              </p>

            </div>


            {/* Actions */}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              {/* Cancel */}

              <button
                type="button"
                onClick={() => setDeleteEmployee(null)}
                className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>


              {/* Delete */}

              <button
                type="button"
                onClick={handleDeleteEmployee}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
              >

                <Trash2 size={17} />

                Delete Employee

              </button>

            </div>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
}

export default Employees;

