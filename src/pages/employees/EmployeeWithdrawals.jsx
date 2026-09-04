
// src/pages/employees/EmployeeWithdrawals.jsx

import React, { useEffect, useMemo, useState } from "react";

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

import {
  getEmployees,
  getWithdrawals,
  addWithdrawal,
  updateWithdrawal,
  deleteWithdrawal,
} from "../../data/employeeData";

const EmployeeWithdrawals = () => {
  const [employees, setEmployees] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewWithdrawal, setViewWithdrawal] = useState(null);
  const [editWithdrawal, setEditWithdrawal] = useState(null);
  const [deleteWithdrawalData, setDeleteWithdrawalData] = useState(null);

  const emptyForm = {
    employeeId: "",
    withdrawalDate: "",
    reason: "Resignation",
    remarks: "",
    status: "Pending",
  };

  const [formData, setFormData] = useState(emptyForm);

  const loadData = () => {
    setEmployees(getEmployees());
    setWithdrawals(getWithdrawals());
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredWithdrawals = useMemo(() => {
    const value = search.toLowerCase().trim();

    return withdrawals.filter((withdrawal) => {
      const matchesSearch =
        !value ||
        withdrawal.employeeName?.toLowerCase().includes(value) ||
        withdrawal.employeeCode?.toLowerCase().includes(value) ||
        withdrawal.branch?.toLowerCase().includes(value) ||
        withdrawal.reason?.toLowerCase().includes(value) ||
        withdrawal.status?.toLowerCase().includes(value);

      const matchesStatus =
        statusFilter === "All" ||
        withdrawal.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [withdrawals, search, statusFilter]);

  const totalWithdrawals = withdrawals.length;

  const pendingWithdrawals = withdrawals.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedWithdrawals = withdrawals.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejectedWithdrawals = withdrawals.filter(
    (item) => item.status === "Rejected"
  ).length;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.employeeId ||
      !formData.withdrawalDate ||
      !formData.reason
    ) {
      alert(
        "Please select an employee and complete the required fields."
      );
      return;
    }

    const employee = employees.find(
      (item) =>
        Number(item.id) === Number(formData.employeeId)
    );

    if (!employee) return;

    const withdrawalData = {
      employeeId: Number(formData.employeeId),
      employeeName: employee.name,
      employeeCode: employee.employeeCode,
      branch: employee.branch,
      withdrawalDate: formData.withdrawalDate,
      reason: formData.reason,
      remarks: formData.remarks,
      status: formData.status,
    };

    if (editWithdrawal) {
      updateWithdrawal(editWithdrawal.id, withdrawalData);
    } else {
      addWithdrawal(withdrawalData);
    }

    loadData();

    setShowAddModal(false);
    setEditWithdrawal(null);
    setFormData(emptyForm);
  };

  const openEdit = (withdrawal) => {
    setEditWithdrawal(withdrawal);

    setFormData({
      employeeId: withdrawal.employeeId,
      withdrawalDate: withdrawal.withdrawalDate || "",
      reason: withdrawal.reason || "Resignation",
      remarks: withdrawal.remarks || "",
      status: withdrawal.status || "Pending",
    });

    setShowAddModal(true);
    setOpenMenu(null);
  };

  const handleDelete = () => {
    if (!deleteWithdrawalData) return;

    deleteWithdrawal(deleteWithdrawalData.id);

    loadData();

    setDeleteWithdrawalData(null);
  };

  const updateStatus = (withdrawal, status) => {
    updateWithdrawal(withdrawal.id, {
      status,
    });

    loadData();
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
      <div className="p-6 space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#111111]">
              Employee Withdrawals
            </h1>

            <p className="text-sm text-[#777777] mt-1">
              Manage employee resignation and withdrawal records
            </p>
          </div>

          <button
            onClick={() => {
              setEditWithdrawal(null);
              setFormData(emptyForm);
              setShowAddModal(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C51F32] text-white rounded-lg font-medium shadow-sm transition hover:bg-[#A91829]"
          >
            <Plus size={18} />
            Add Withdrawal
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <SummaryCard
            title="Total"
            value={totalWithdrawals}
            icon={<UserMinus size={21} />}
            iconClass="bg-[#FDF1F3] text-[#C51F32]"
          />

          <SummaryCard
            title="Pending"
            value={pendingWithdrawals}
            icon={<Clock size={21} />}
            iconClass="bg-orange-50 text-orange-600"
          />

          <SummaryCard
            title="Approved"
            value={approvedWithdrawals}
            icon={<CheckCircle size={21} />}
            iconClass="bg-green-50 text-green-600"
          />

          <SummaryCard
            title="Rejected"
            value={rejectedWithdrawals}
            icon={<XCircle size={21} />}
            iconClass="bg-red-50 text-red-600"
          />
        </div>

        {/* Filters */}
        <div className="bg-white border border-[#E5E5E5] rounded-xl p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search employee, code, branch, reason..."
                className="w-full pl-10 pr-4 py-2.5 border border-[#DDDDDD] rounded-lg text-sm text-[#333333] placeholder:text-[#999999] focus:outline-none focus:ring-2 focus:ring-[#C51F32]/20 focus:border-[#C51F32] transition"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Pending", "Approved", "Rejected"].map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                      statusFilter === status
                        ? "bg-[#C51F32] text-white shadow-sm"
                        : "bg-[#F5F5F5] text-[#666666] hover:bg-[#EEEEEE]"
                    }`}
                  >
                    {status}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px]">
              <thead className="bg-[#FAFAFA] border-b border-[#EEEEEE]">
                <tr>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-[#777777] uppercase tracking-wide">
                    Employee
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-[#777777] uppercase tracking-wide">
                    Branch
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-[#777777] uppercase tracking-wide">
                    Withdrawal Date
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-[#777777] uppercase tracking-wide">
                    Reason
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-[#777777] uppercase tracking-wide">
                    Remarks
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-[#777777] uppercase tracking-wide">
                    Status
                  </th>

                  <th className="text-right px-5 py-4 text-xs font-semibold text-[#777777] uppercase tracking-wide">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredWithdrawals.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-14 text-center text-sm text-[#777777]"
                    >
                      No withdrawal records found.
                    </td>
                  </tr>
                ) : (
                  filteredWithdrawals.map((withdrawal) => (
                    <tr
                      key={withdrawal.id}
                      className="border-b border-[#F0F0F0] last:border-b-0 hover:bg-[#FCFCFC] transition"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#FDF1F3] text-[#C51F32] flex items-center justify-center shrink-0">
                            <UserMinus size={17} />
                          </div>

                          <div>
                            <p className="font-medium text-[#222222]">
                              {withdrawal.employeeName}
                            </p>

                            <p className="text-xs text-[#888888] mt-0.5">
                              {withdrawal.employeeCode}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-[#555555]">
                          <Building2
                            size={15}
                            className="text-[#999999]"
                          />
                          {withdrawal.branch || "-"}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-[#555555]">
                          <CalendarDays
                            size={15}
                            className="text-[#999999]"
                          />
                          {formatDate(withdrawal.withdrawalDate)}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-medium text-[#333333]">
                          {withdrawal.reason}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm text-[#666666]">
                          {withdrawal.remarks || "-"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={withdrawal.status} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="relative flex justify-end">
                          <button
                            onClick={() =>
                              setOpenMenu(
                                openMenu === withdrawal.id
                                  ? null
                                  : withdrawal.id
                              )
                            }
                            className="p-2 rounded-lg text-[#666666] hover:bg-[#F5F5F5] hover:text-[#222222] transition"
                          >
                            <MoreVertical size={18} />
                          </button>

                          {openMenu === withdrawal.id && (
                            <div className="absolute right-5 top-12 z-50 w-48 rounded-lg border border-[#E5E5E5] bg-white p-1.5 shadow-xl">
                              <button
                                onClick={() => {
                                  setViewWithdrawal(withdrawal);
                                  setOpenMenu(null);
                                }}
                                className="w-full px-3 py-2.5 text-left text-sm text-[#444444] flex items-center gap-2 rounded-md hover:bg-[#F8F8F8] transition"
                              >
                                <Eye size={16} />
                                View
                              </button>

                              <button
                                onClick={() =>
                                  openEdit(withdrawal)
                                }
                                className="w-full px-3 py-2.5 text-left text-sm text-[#444444] flex items-center gap-2 rounded-md hover:bg-[#F8F8F8] transition"
                              >
                                <Pencil size={16} />
                                Edit
                              </button>

                              {withdrawal.status === "Pending" && (
                                <>
                                  <button
                                    onClick={() =>
                                      updateStatus(
                                        withdrawal,
                                        "Approved"
                                      )
                                    }
                                    className="w-full px-3 py-2.5 text-left text-sm text-green-600 flex items-center gap-2 rounded-md hover:bg-green-50 transition"
                                  >
                                    <CheckCircle size={16} />
                                    Approve
                                  </button>

                                  <button
                                    onClick={() =>
                                      updateStatus(
                                        withdrawal,
                                        "Rejected"
                                      )
                                    }
                                    className="w-full px-3 py-2.5 text-left text-sm text-[#C51F32] flex items-center gap-2 rounded-md hover:bg-[#FDF1F3] transition"
                                  >
                                    <XCircle size={16} />
                                    Reject
                                  </button>
                                </>
                              )}

                              <button
                                onClick={() => {
                                  setDeleteWithdrawalData(withdrawal);
                                  setOpenMenu(null);
                                }}
                                className="w-full px-3 py-2.5 text-left text-sm text-[#C51F32] flex items-center gap-2 rounded-md hover:bg-[#FDF1F3] transition"
                              >
                                <Trash2 size={16} />
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-[999] bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#EEEEEE]">
                <div>
                  <h2 className="text-lg font-semibold text-[#111111]">
                    {editWithdrawal
                      ? "Edit Withdrawal"
                      : "Add Withdrawal"}
                  </h2>

                  <p className="text-sm text-[#777777] mt-1">
                    Create a withdrawal record for an employee
                  </p>
                </div>

                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setEditWithdrawal(null);
                  }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#777777] hover:bg-[#F5F5F5] hover:text-[#222222] transition"
                >
                  <X size={20} />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-6 space-y-5"
              >
                <div>
                  <label className="block text-sm font-medium text-[#444444] mb-1.5">
                    Employee
                  </label>

                  <select
                    value={formData.employeeId}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        employeeId: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 border border-[#DDDDDD] rounded-lg text-sm text-[#333333] bg-white focus:outline-none focus:ring-2 focus:ring-[#C51F32]/20 focus:border-[#C51F32] transition"
                  >
                    <option value="">
                      Select Employee
                    </option>

                    {employees.map((employee) => (
                      <option
                        key={employee.id}
                        value={employee.id}
                      >
                        {employee.name} - {employee.employeeCode}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#444444] mb-1.5">
                    Withdrawal Date
                  </label>

                  <input
                    type="date"
                    value={formData.withdrawalDate}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        withdrawalDate: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 border border-[#DDDDDD] rounded-lg text-sm text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#C51F32]/20 focus:border-[#C51F32] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#444444] mb-1.5">
                    Reason
                  </label>

                  <select
                    value={formData.reason}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        reason: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 border border-[#DDDDDD] rounded-lg text-sm text-[#333333] bg-white focus:outline-none focus:ring-2 focus:ring-[#C51F32]/20 focus:border-[#C51F32] transition"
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

                    <option value="Contract End">
                      Contract End
                    </option>

                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#444444] mb-1.5">
                    Remarks
                  </label>

                  <textarea
                    rows="3"
                    value={formData.remarks}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        remarks: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 border border-[#DDDDDD] rounded-lg text-sm text-[#333333] resize-none focus:outline-none focus:ring-2 focus:ring-[#C51F32]/20 focus:border-[#C51F32] transition"
                    placeholder="Enter remarks..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#444444] mb-1.5">
                    Status
                  </label>

                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        status: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 border border-[#DDDDDD] rounded-lg text-sm text-[#333333] bg-white focus:outline-none focus:ring-2 focus:ring-[#C51F32]/20 focus:border-[#C51F32] transition"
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

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      setEditWithdrawal(null);
                    }}
                    className="px-4 py-2.5 border border-[#DDDDDD] rounded-lg text-sm font-medium text-[#555555] hover:bg-[#F7F7F7] transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#C51F32] text-white rounded-lg text-sm font-medium shadow-sm hover:bg-[#A91829] transition"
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

        {/* View Modal */}
        {viewWithdrawal && (
          <div className="fixed inset-0 z-[999] bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#EEEEEE]">
                <div>
                  <h2 className="text-lg font-semibold text-[#111111]">
                    Withdrawal Details
                  </h2>

                  <p className="text-sm text-[#777777] mt-1">
                    View withdrawal record information
                  </p>
                </div>

                <button
                  onClick={() =>
                    setViewWithdrawal(null)
                  }
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#777777] hover:bg-[#F5F5F5] hover:text-[#222222] transition"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <Detail
                  label="Employee"
                  value={viewWithdrawal.employeeName}
                />

                <Detail
                  label="Employee Code"
                  value={viewWithdrawal.employeeCode}
                />

                <Detail
                  label="Branch"
                  value={viewWithdrawal.branch}
                />

                <Detail
                  label="Withdrawal Date"
                  value={formatDate(
                    viewWithdrawal.withdrawalDate
                  )}
                />

                <Detail
                  label="Reason"
                  value={viewWithdrawal.reason}
                />

                <Detail
                  label="Remarks"
                  value={viewWithdrawal.remarks || "-"}
                />

                <Detail
                  label="Status"
                  value={viewWithdrawal.status}
                />
              </div>
            </div>
          </div>
        )}

        {/* Delete Modal */}
        {deleteWithdrawalData && (
          <div className="fixed inset-0 z-[999] bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FDF1F3] text-[#C51F32] flex items-center justify-center shrink-0">
                  <AlertTriangle size={20} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#111111]">
                    Delete Withdrawal?
                  </h3>

                  <p className="text-sm text-[#777777] mt-1 leading-6">
                    Are you sure you want to delete this
                    withdrawal record for{" "}
                    <strong className="text-[#333333]">
                      {deleteWithdrawalData.employeeName}
                    </strong>
                    ?
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() =>
                    setDeleteWithdrawalData(null)
                  }
                  className="px-4 py-2.5 border border-[#DDDDDD] rounded-lg text-sm font-medium text-[#555555] hover:bg-[#F7F7F7] transition"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  className="px-4 py-2.5 bg-[#C51F32] text-white rounded-lg text-sm font-medium hover:bg-[#A91829] transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

const SummaryCard = ({
  title,
  value,
  icon,
  iconClass,
}) => (
  <div className="bg-white border border-[#E5E5E5] rounded-xl p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-[#777777]">
          {title}
        </p>

        <p className="text-2xl font-bold text-[#111111] mt-1">
          {value}
        </p>
      </div>

      <div
        className={`w-11 h-11 rounded-lg flex items-center justify-center ${iconClass}`}
      >
        {icon}
      </div>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const config = {
    Pending: {
      className: "bg-orange-50 text-orange-700",
      icon: <Clock size={13} />,
    },

    Approved: {
      className: "bg-green-50 text-green-700",
      icon: <CheckCircle size={13} />,
    },

    Rejected: {
      className: "bg-red-50 text-red-700",
      icon: <XCircle size={13} />,
    },
  };

  const current = config[status] || config.Pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${current.className}`}
    >
      {current.icon}
      {status}
    </span>
  );
};

const Detail = ({ label, value }) => (
  <div className="flex justify-between gap-4 border-b border-[#F0F0F0] pb-3">
    <span className="text-sm text-[#777777]">
      {label}
    </span>

    <span className="text-sm font-medium text-[#222222] text-right">
      {value}
    </span>
  </div>
);

export default EmployeeWithdrawals;

