import React, { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  Clock3,
  XCircle,
  MapPin,
  Eye,
  Check,
  X,
  Filter,
  CalendarDays,
} from "lucide-react";
import DashboardLayout from "../layout/DashboardLayout";
import PageHeader from "../layout/PageHeader";
import { formatDateForApi } from "../Hooks/hooks";

function ClientApproval({ selectedDate, onDateChange }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  const [records, setRecords] = useState([
    {
      id: 1,
      employeeId: "EMP-001",
      employee: "Arun Kumar",
      location: "Chennai Central",
      date: "2026-09-01",
      checkIn: "09:02 AM",
      checkOut: "06:01 PM",
      status: "Pending Approval",
    },
    {
      id: 2,
      employeeId: "EMP-002",
      employee: "Suresh Raj",
      location: "Chennai Central",
      date: "2026-09-01",
      checkIn: "09:08 AM",
      checkOut: "06:05 PM",
      status: "Pending Approval",
    },
    {
      id: 3,
      employeeId: "EMP-003",
      employee: "Vijay Kumar",
      location: "OMR Site",
      date: "2026-09-01",
      checkIn: "09:15 AM",
      checkOut: "06:02 PM",
      status: "Pending Approval",
    },
    {
      id: 4,
      employeeId: "EMP-004",
      employee: "Ramesh Babu",
      location: "OMR Site",
      date: "2026-08-31",
      checkIn: "09:05 AM",
      checkOut: "06:00 PM",
      status: "Approved",
    },
    {
      id: 5,
      employeeId: "EMP-005",
      employee: "Praveen Kumar",
      location: "Guindy Office",
      date: "2026-08-31",
      checkIn: "09:12 AM",
      checkOut: "06:10 PM",
      status: "Approved",
    },
    {
      id: 6,
      employeeId: "EMP-006",
      employee: "Manoj S",
      location: "Guindy Office",
      date: "2026-08-31",
      checkIn: "09:35 AM",
      checkOut: "05:55 PM",
      status: "Rejected",
    },
  ]);

  /*
   * Convert the selected Date object into YYYY-MM-DD.
   *
   * This is the value that will eventually be sent to the API:
   *
   * GET /client/attendance/approval?date=2026-09-01
   */
  const selectedDateValue = selectedDate
    ? formatDateForApi(selectedDate)
    : "";

  /*
   * Records for the selected date only.
   *
   * Everything below this point works only with this date's records.
   */
  const dateRecords = useMemo(() => {
    if (!selectedDateValue) {
      return [];
    }

    return records.filter((record) => record.date === selectedDateValue);
  }, [records, selectedDateValue]);

  /*
   * Locations should also come only from the selected date.
   */
  const locations = useMemo(() => {
    return [...new Set(dateRecords.map((record) => record.location))];
  }, [dateRecords]);

  /*
   * Summary counts are based only on the selected date.
   */
  const pendingCount = dateRecords.filter(
    (record) => record.status === "Pending Approval"
  ).length;

  const approvedCount = dateRecords.filter(
    (record) => record.status === "Approved"
  ).length;

  const rejectedCount = dateRecords.filter(
    (record) => record.status === "Rejected"
  ).length;

  const totalCount = dateRecords.length;

  /*
   * Apply search, status and location filters
   * after filtering by selected date.
   */
  const filteredRecords = useMemo(() => {
    return dateRecords.filter((record) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        record.employee.toLowerCase().includes(search) ||
        record.employeeId.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesLocation =
        locationFilter === "All" || record.location === locationFilter;

      return matchesSearch && matchesStatus && matchesLocation;
    });
  }, [
    dateRecords,
    searchTerm,
    statusFilter,
    locationFilter,
  ]);

  /*
   * Change selected date.
   *
   * The date input gives YYYY-MM-DD.
   *
   * We construct the Date using local date parts to avoid
   * timezone-related date shifting.
   */
  const handleDateChange = (event) => {
    const value = event.target.value;

    if (!value) {
      return;
    }

    const [year, month, day] = value.split("-").map(Number);

    const newDate = new Date(year, month - 1, day);

    onDateChange(newDate);

    // Reset other filters when date changes.
    setSearchTerm("");
    setStatusFilter("All");
    setLocationFilter("All");
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending Approval":
        return "bg-yellow-50 text-yellow-600";

      case "Approved":
        return "bg-green-50 text-green-600";

      case "Rejected":
        return "bg-red-50 text-red-600";

      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  const formatDisplayDate = (date) => {
    if (!date) {
      return "";
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleApprove = (id) => {
    setRecords((current) =>
      current.map((record) =>
        record.id === id
          ? {
              ...record,
              status: "Approved",
            }
          : record
      )
    );
  };

  const handleReject = (id) => {
    setRecords((current) =>
      current.map((record) =>
        record.id === id
          ? {
              ...record,
              status: "Rejected",
            }
          : record
      )
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <PageHeader
          title="Attendance Approval"
          description="Review verified attendance records and approve them."
        />

        {/* Date Selection */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <CalendarDays
                  size={18}
                  className="text-[#C51F32]"
                />

                <p className="text-sm font-medium text-[#111111]">
                  Attendance Date
                </p>
              </div>

              <p className="mt-1 text-xs text-gray-500">
                Showing approval records for{" "}
                <span className="font-medium text-gray-700">
                  {formatDisplayDate(selectedDate)}
                </span>
              </p>
            </div>

            <input
              type="date"
              value={selectedDateValue}
              max={formatDateForApi(new Date())}
              onChange={handleDateChange}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
            />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Total */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Records
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {totalCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Attendance records
                </p>
              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <CheckCircle2 size={20} />
              </div>
            </div>
          </div>

          {/* Pending */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Pending Approval
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {pendingCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Requires your approval
                </p>
              </div>

              <div className="rounded-lg bg-yellow-50 p-3 text-yellow-600">
                <Clock3 size={20} />
              </div>
            </div>
          </div>

          {/* Approved */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Approved
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {approvedCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Approved attendance
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <CheckCircle2 size={20} />
              </div>
            </div>
          </div>

          {/* Rejected */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Rejected
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {rejectedCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Rejected attendance
                </p>
              </div>

              <div className="rounded-lg bg-red-50 p-3 text-red-600">
                <XCircle size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search employee name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              />
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <Filter
                size={17}
                className="text-gray-400"
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-[#C51F32]"
              >
                <option value="All">All Status</option>
                <option value="Pending Approval">
                  Pending Approval
                </option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Location */}
            <select
              value={locationFilter}
              onChange={(e) =>
                setLocationFilter(e.target.value)
              }
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-[#C51F32]"
            >
              <option value="All">All Locations</option>

              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Approval Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-[#111111]">
              Attendance Approval
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Approve attendance records that have been verified.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/70">
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Employee
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Location
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Date
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Check In
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Check Out
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Status
                  </th>

                  <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition hover:bg-gray-50/70"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-[#111111]">
                        {record.employee}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {record.employeeId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin
                          size={15}
                          className="text-gray-400"
                        />

                        {record.location}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {record.date}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {record.checkIn}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {record.checkOut}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                          record.status
                        )}`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      {record.status === "Pending Approval" ? (
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleApprove(record.id)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#C51F32] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#a91829]"
                          >
                            <Check size={15} />
                            Approve
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleReject(record.id)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          >
                            <X size={15} />
                            Reject
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-[#C51F32]/30 hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-gray-100 md:hidden">
            {filteredRecords.map((record) => (
              <div key={record.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#111111]">
                      {record.employee}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {record.employeeId}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                      record.status
                    )}`}
                  >
                    {record.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin
                      size={15}
                      className="text-gray-400"
                    />

                    {record.location}
                  </p>

                  <p className="text-sm text-gray-600">
                    <span className="text-gray-400">
                      Date:
                    </span>{" "}
                    {record.date}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <p className="text-sm text-gray-600">
                      <span className="text-gray-400">
                        Check In:
                      </span>{" "}
                      {record.checkIn}
                    </p>

                    <p className="text-sm text-gray-600">
                      <span className="text-gray-400">
                        Check Out:
                      </span>{" "}
                      {record.checkOut}
                    </p>
                  </div>
                </div>

                {record.status === "Pending Approval" ? (
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleApprove(record.id)
                      }
                      className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-3 py-2.5 text-sm font-medium text-white transition hover:bg-[#a91829]"
                    >
                      <Check size={16} />
                      Approve
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleReject(record.id)
                      }
                      className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <X size={16} />
                      Reject
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:border-[#C51F32]/30 hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                  >
                    <Eye size={16} />
                    View Attendance
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredRecords.length === 0 && (
            <div className="px-5 py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <CheckCircle2 size={22} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-[#111111]">
                No attendance records found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                There are no approval records for{" "}
                {formatDisplayDate(selectedDate)}.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ClientApproval;