import React, { useState } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  UserMinus,
  Eye,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  CalendarDays,
  User,
  Building2,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

// =====================================================
// DUMMY WITHDRAWAL DATA
// =====================================================

const initialWithdrawals = [
  {
    id: 1,
    employeeName: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    branch: "Kochi",
    withdrawalDate: "25 Aug 2026",
    reason: "Resignation",
    remarks: "Personal reasons",
    status: "Pending",
  },
  {
    id: 2,
    employeeName: "Rahul Raj",
    employeeCode: "KOC-SEC-26-002",
    branch: "Kochi",
    withdrawalDate: "20 Aug 2026",
    reason: "Resignation",
    remarks: "Better opportunity",
    status: "Approved",
  },
  {
    id: 3,
    employeeName: "Vishnu Prasad",
    employeeCode: "TSR-SEC-26-001",
    branch: "Thrissur",
    withdrawalDate: "18 Aug 2026",
    reason: "Termination",
    remarks: "Policy violation",
    status: "Approved",
  },
  {
    id: 4,
    employeeName: "Suresh Kumar",
    employeeCode: "CLT-SEC-26-001",
    branch: "Calicut",
    withdrawalDate: "15 Aug 2026",
    reason: "Resignation",
    remarks: "Personal reasons",
    status: "Rejected",
  },
];

// =====================================================
// EMPLOYEE WITHDRAWALS
// =====================================================

function EmployeeWithdrawals() {
  const [withdrawals, setWithdrawals] =
    useState(initialWithdrawals);

  const [search, setSearch] = useState("");

  const [openMenu, setOpenMenu] = useState(null);

  const [showAddModal, setShowAddModal] = useState(false);

  const [viewWithdrawal, setViewWithdrawal] = useState(null);

  const [editWithdrawal, setEditWithdrawal] = useState(null);

  const [deleteWithdrawal, setDeleteWithdrawal] = useState(null);

  // =====================================================
  // NEW WITHDRAWAL FORM
  // =====================================================

  const [formData, setFormData] = useState({
    employeeName: "",
    employeeCode: "",
    branch: "",
    withdrawalDate: "",
    reason: "Resignation",
    remarks: "",
    status: "Pending",
  });

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredWithdrawals = withdrawals.filter(
    (withdrawal) => {
      const searchValue = search.toLowerCase();

      return (
        withdrawal.employeeName
          .toLowerCase()
          .includes(searchValue) ||
        withdrawal.employeeCode
          .toLowerCase()
          .includes(searchValue) ||
        withdrawal.branch
          .toLowerCase()
          .includes(searchValue) ||
        withdrawal.reason
          .toLowerCase()
          .includes(searchValue) ||
        withdrawal.status
          .toLowerCase()
          .includes(searchValue)
      );
    }
  );

  // =====================================================
  // SUMMARY
  // =====================================================

  const totalWithdrawals = withdrawals.length;

  const pendingWithdrawals = withdrawals.filter(
    (withdrawal) => withdrawal.status === "Pending"
  ).length;

  const approvedWithdrawals = withdrawals.filter(
    (withdrawal) => withdrawal.status === "Approved"
  ).length;

  const rejectedWithdrawals = withdrawals.filter(
    (withdrawal) => withdrawal.status === "Rejected"
  ).length;

  // =====================================================
  // FORM CHANGE
  // =====================================================

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // RESET FORM
  // =====================================================

  const resetForm = () => {
    setFormData({
      employeeName: "",
      employeeCode: "",
      branch: "",
      withdrawalDate: "",
      reason: "Resignation",
      remarks: "",
      status: "Pending",
    });
  };

  // =====================================================
  // ADD WITHDRAWAL
  // =====================================================

  const handleAddWithdrawal = (e) => {
    e.preventDefault();

    const newWithdrawal = {
      id: Date.now(),
      ...formData,
    };

    setWithdrawals((previous) => [
      newWithdrawal,
      ...previous,
    ]);

    setShowAddModal(false);
    resetForm();
  };

  // =====================================================
  // UPDATE WITHDRAWAL
  // =====================================================

  const handleUpdateWithdrawal = (e) => {
    e.preventDefault();

    setWithdrawals((previous) =>
      previous.map((withdrawal) =>
        withdrawal.id === editWithdrawal.id
          ? {
              ...withdrawal,
              ...formData,
            }
          : withdrawal
      )
    );

    setEditWithdrawal(null);
    resetForm();
  };

  // =====================================================
  // DELETE WITHDRAWAL
  // =====================================================

  const handleDeleteWithdrawal = () => {
    if (!deleteWithdrawal) return;

    setWithdrawals((previous) =>
      previous.filter(
        (withdrawal) =>
          withdrawal.id !== deleteWithdrawal.id
      )
    );

    setDeleteWithdrawal(null);
    setOpenMenu(null);
  };

  // =====================================================
  // OPEN EDIT
  // =====================================================

  const handleEdit = (withdrawal) => {
    setFormData({
      employeeName: withdrawal.employeeName,
      employeeCode: withdrawal.employeeCode,
      branch: withdrawal.branch,
      withdrawalDate: withdrawal.withdrawalDate,
      reason: withdrawal.reason,
      remarks: withdrawal.remarks,
      status: withdrawal.status,
    });

    setEditWithdrawal(withdrawal);
    setOpenMenu(null);
  };

  // =====================================================
  // STATUS STYLE
  // =====================================================

  const getStatusStyle = (status) => {
    if (status === "Approved") {
      return "bg-green-50 text-green-700";
    }

    if (status === "Rejected") {
      return "bg-red-50 text-red-700";
    }

    return "bg-yellow-50 text-yellow-700";
  };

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
            Employee Withdrawals
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Manage employee resignation and withdrawal records.
          </p>

        </div>

        {/* Add Withdrawal */}

        <button
          type="button"
          onClick={() => {
            resetForm();
            setShowAddModal(true);
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
        >
          <Plus size={18} />
          Add Withdrawal
        </button>

      </div>


      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Total */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-[#777777]">
                Total Withdrawals
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {totalWithdrawals}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <UserMinus size={21} />
            </div>

          </div>

        </div>


        {/* Pending */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-[#777777]">
                Pending
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {pendingWithdrawals}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-yellow-50 text-yellow-600">
              <Clock size={21} />
            </div>

          </div>

        </div>


        {/* Approved */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-[#777777]">
                Approved
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {approvedWithdrawals}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-600">
              <CheckCircle size={21} />
            </div>

          </div>

        </div>


        {/* Rejected */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-[#777777]">
                Rejected
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {rejectedWithdrawals}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <XCircle size={21} />
            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          TABLE
      ================================================= */}

      <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* Header */}

        <div className="flex flex-col gap-4 border-b border-[#EEEEEE] p-5 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-base font-semibold text-[#111111]">
              Withdrawal Records
            </h2>

            <p className="mt-1 text-xs text-[#777777]">
              View and manage employee withdrawal records.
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
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search withdrawals..."
              className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            />

          </div>

        </div>


        {/* Table */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead>

              <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Employee
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Branch
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Withdrawal Date
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Reason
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

              {filteredWithdrawals.map(
                (withdrawal) => (

                  <tr
                    key={withdrawal.id}
                    className="border-b border-[#F0F0F0] transition hover:bg-[#FCFCFC]"
                  >

                    {/* Employee */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF1F3] text-sm font-semibold text-[#C51F32]">

                          {withdrawal.employeeName
                            .split(" ")
                            .map(
                              (name) => name[0]
                            )
                            .join("")
                            .slice(0, 2)}

                        </div>

                        <div>

                          <p className="text-sm font-semibold text-[#222222]">
                            {withdrawal.employeeName}
                          </p>

                          <p className="mt-0.5 text-xs text-[#888888]">
                            {withdrawal.employeeCode}
                          </p>

                        </div>

                      </div>

                    </td>


                    {/* Branch */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <Building2
                          size={15}
                          className="text-[#999999]"
                        />

                        <span className="text-sm text-[#333333]">
                          {withdrawal.branch}
                        </span>

                      </div>

                    </td>


                    {/* Date */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <CalendarDays
                          size={15}
                          className="text-[#999999]"
                        />

                        <span className="text-sm text-[#555555]">
                          {withdrawal.withdrawalDate}
                        </span>

                      </div>

                    </td>


                    {/* Reason */}

                    <td className="px-5 py-4">

                      <div>

                        <p className="text-sm font-medium text-[#333333]">
                          {withdrawal.reason}
                        </p>

                        <p className="mt-0.5 max-w-[180px] truncate text-xs text-[#888888]">
                          {withdrawal.remarks ||
                            "No remarks"}
                        </p>

                      </div>

                    </td>


                    {/* Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusStyle(
                          withdrawal.status
                        )}`}
                      >
                        {withdrawal.status}
                      </span>

                    </td>


                    {/* Actions */}

                    <td className="relative px-5 py-4 text-right">

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(
                            openMenu === withdrawal.id
                              ? null
                              : withdrawal.id
                          )
                        }
                        className="rounded-lg p-2 text-[#777777] transition hover:bg-[#F5F5F5] hover:text-[#C51F32]"
                      >
                        <MoreVertical size={18} />
                      </button>


                      {openMenu === withdrawal.id && (

                        <div className="absolute right-5 top-12 z-20 w-44 rounded-lg border border-[#E5E5E5] bg-white p-1.5 text-left shadow-lg">

                          {/* View */}

                          <button
                            type="button"
                            onClick={() => {
                              setViewWithdrawal(
                                withdrawal
                              );
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] transition hover:bg-[#F7F7F7]"
                          >
                            <Eye size={16} />
                            View
                          </button>


                          {/* Edit */}

                          <button
                            type="button"
                            onClick={() =>
                              handleEdit(withdrawal)
                            }
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] transition hover:bg-[#F7F7F7]"
                          >
                            <Pencil size={16} />
                            Edit
                          </button>


                          {/* Delete */}

                          <button
                            type="button"
                            onClick={() => {
                              setDeleteWithdrawal(
                                withdrawal
                              );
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

                )
              )}


              {/* No results */}

              {filteredWithdrawals.length === 0 && (

                <tr>

                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center"
                  >

                    <div className="flex flex-col items-center">

                      <UserMinus
                        size={35}
                        className="mb-3 text-gray-300"
                      />

                      <p className="text-sm font-medium text-[#555555]">
                        No withdrawal records found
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
          ADD / EDIT MODAL
      ================================================= */}

      {(showAddModal || editWithdrawal) && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">

          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-[#EEEEEE] px-6 py-4">

              <div>

                <h2 className="text-lg font-semibold text-[#111111]">
                  {editWithdrawal
                    ? "Edit Withdrawal"
                    : "Add Withdrawal"}
                </h2>

                <p className="mt-1 text-xs text-[#888888]">
                  {editWithdrawal
                    ? "Update withdrawal information."
                    : "Add a new employee withdrawal record."}
                </p>

              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAddModal(false);
                  setEditWithdrawal(null);
                  resetForm();
                }}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={19} />
              </button>

            </div>


            {/* Form */}

            <form
              onSubmit={
                editWithdrawal
                  ? handleUpdateWithdrawal
                  : handleAddWithdrawal
              }
              className="space-y-5 p-6"
            >

              {/* Employee Name */}

              <div>

                <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                  Employee Name
                </label>

                <div className="relative">

                  <User
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                  />

                  <input
                    type="text"
                    name="employeeName"
                    value={formData.employeeName}
                    onChange={handleFormChange}
                    placeholder="Enter employee name"
                    required
                    className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>

              </div>


              {/* Employee Code */}

              <div>

                <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                  Employee Code
                </label>

                <input
                  type="text"
                  name="employeeCode"
                  value={formData.employeeCode}
                  onChange={handleFormChange}
                  placeholder="Example: KOC-SEC-26-001"
                  required
                  className="w-full rounded-lg border border-[#DDDDDD] px-4 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

              </div>


              {/* Branch */}

              <div>

                <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                  Branch
                </label>

                <div className="relative">

                  <Building2
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                  />

                  <input
                    type="text"
                    name="branch"
                    value={formData.branch}
                    onChange={handleFormChange}
                    placeholder="Enter branch"
                    required
                    className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>

              </div>


              {/* Date + Reason */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>

                  <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                    Withdrawal Date
                  </label>

                  <div className="relative">

                    <CalendarDays
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                    />

                    <input
                      type="date"
                      name="withdrawalDate"
                      value={formData.withdrawalDate}
                      onChange={handleFormChange}
                      required
                      className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    />

                  </div>

                </div>


                <div>

                  <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                    Reason
                  </label>

                  <select
                    name="reason"
                    value={formData.reason}
                    onChange={handleFormChange}
                    className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  >
                    <option value="Resignation">
                      Resignation
                    </option>
                    <option value="Termination">
                      Termination
                    </option>
                    <option value="Retirement">
                      Retirement
                    </option>
                    <option value="Absconding">
                      Absconding
                    </option>
                    <option value="Contract End">
                      Contract End
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>

                </div>

              </div>


              {/* Remarks */}

              <div>

                <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                  Remarks
                </label>

                <div className="relative">

                  <FileText
                    size={17}
                    className="absolute left-3 top-3 text-[#999999]"
                  />

                  <textarea
                    name="remarks"
                    value={formData.remarks}
                    onChange={handleFormChange}
                    placeholder="Enter additional remarks..."
                    rows="3"
                    className="w-full resize-none rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>

              </div>


              {/* Status */}

              <div>

                <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleFormChange}
                  className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                >
                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Approved">
                    Approved
                  </option>

                  <option value="Rejected">
                    Rejected
                  </option>
                </select>

              </div>


              {/* Buttons */}

              <div className="flex flex-col-reverse gap-3 border-t border-[#EEEEEE] pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditWithdrawal(null);
                    resetForm();
                  }}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
                >
                  {editWithdrawal
                    ? "Update Withdrawal"
                    : "Add Withdrawal"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* =================================================
          VIEW MODAL
      ================================================= */}

      {viewWithdrawal && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-[#EEEEEE] px-6 py-4">

              <div>

                <h2 className="text-lg font-semibold text-[#111111]">
                  Withdrawal Details
                </h2>

                <p className="mt-1 text-xs text-[#888888]">
                  Employee withdrawal information.
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setViewWithdrawal(null)
                }
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100"
              >
                <X size={19} />
              </button>

            </div>


            <div className="space-y-5 p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FDF1F3] font-semibold text-[#C51F32]">
                  {viewWithdrawal.employeeName
                    .split(" ")
                    .map((name) => name[0])
                    .join("")
                    .slice(0, 2)}
                </div>

                <div>

                  <p className="font-semibold text-[#222222]">
                    {viewWithdrawal.employeeName}
                  </p>

                  <p className="text-xs text-[#888888]">
                    {viewWithdrawal.employeeCode}
                  </p>

                </div>

              </div>


              <div className="grid grid-cols-2 gap-4">

                <div>
                  <p className="text-xs uppercase tracking-wide text-[#999999]">
                    Branch
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#333333]">
                    {viewWithdrawal.branch}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-[#999999]">
                    Date
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#333333]">
                    {viewWithdrawal.withdrawalDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-[#999999]">
                    Reason
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#333333]">
                    {viewWithdrawal.reason}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-[#999999]">
                    Status
                  </p>
                  <span
                    className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusStyle(
                      viewWithdrawal.status
                    )}`}
                  >
                    {viewWithdrawal.status}
                  </span>
                </div>

              </div>


              <div>

                <p className="text-xs uppercase tracking-wide text-[#999999]">
                  Remarks
                </p>

                <p className="mt-1 text-sm leading-6 text-[#444444]">
                  {viewWithdrawal.remarks ||
                    "No remarks provided."}
                </p>

              </div>


              <button
                type="button"
                onClick={() =>
                  setViewWithdrawal(null)
                }
                className="w-full rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}


      {/* =================================================
          DELETE MODAL
      ================================================= */}

      {deleteWithdrawal && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="flex items-start justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle size={22} />
              </div>

              <button
                type="button"
                onClick={() =>
                  setDeleteWithdrawal(null)
                }
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100"
              >
                <X size={19} />
              </button>

            </div>


            <div className="mt-4">

              <h2 className="text-lg font-semibold text-[#111111]">
                Delete Withdrawal?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">

                Are you sure you want to delete the
                withdrawal record for{" "}

                <span className="font-semibold text-gray-700">
                  {deleteWithdrawal.employeeName}
                </span>
                ?

              </p>

              <p className="mt-2 text-xs text-gray-400">
                This action cannot be undone.
              </p>

            </div>


            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() =>
                  setDeleteWithdrawal(null)
                }
                className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteWithdrawal}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
              >
                <Trash2 size={17} />
                Delete Withdrawal
              </button>

            </div>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
}

export default EmployeeWithdrawals;

