import React, { useMemo, useState } from "react";
import {
  Search,
  ClipboardCheck,
  CheckCircle2,
  Clock3,
  XCircle,
  MapPin,
  Eye,
  Check,
  Filter,
} from "lucide-react";
import DashboardLayout from "../layout/DashboardLayout";
import PageHeader from "../layout/PageHeader";

function ClientAttendance() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  const [attendance, setAttendance] = useState([
    {
      id: 1,
      employeeId: "EMP-001",
      employee: "Arun Kumar",
      location: "Chennai Central",
      date: "01 Sep 2026",
      checkIn: "09:02 AM",
      checkOut: "06:01 PM",
      status: "Verified",
    },
    {
      id: 2,
      employeeId: "EMP-002",
      employee: "Suresh Raj",
      location: "Chennai Central",
      date: "01 Sep 2026",
      checkIn: "09:08 AM",
      checkOut: "06:05 PM",
      status: "Verified",
    },
    {
      id: 3,
      employeeId: "EMP-003",
      employee: "Vijay Kumar",
      location: "OMR Site",
      date: "01 Sep 2026",
      checkIn: "09:15 AM",
      checkOut: "-",
      status: "Pending Verification",
    },
    {
      id: 4,
      employeeId: "EMP-004",
      employee: "Ramesh Babu",
      location: "OMR Site",
      date: "01 Sep 2026",
      checkIn: "-",
      checkOut: "-",
      status: "Absent",
    },
    {
      id: 5,
      employeeId: "EMP-005",
      employee: "Praveen Kumar",
      location: "Guindy Office",
      date: "01 Sep 2026",
      checkIn: "09:21 AM",
      checkOut: "06:10 PM",
      status: "Pending Verification",
    },
    {
      id: 6,
      employeeId: "EMP-006",
      employee: "Manoj S",
      location: "Guindy Office",
      date: "01 Sep 2026",
      checkIn: "09:35 AM",
      checkOut: "-",
      status: "Pending Verification",
    },
  ]);

  const locations = [...new Set(attendance.map((item) => item.location))];

  const verifiedCount = attendance.filter(
    (item) => item.status === "Verified"
  ).length;

  const pendingCount = attendance.filter(
    (item) => item.status === "Pending Verification"
  ).length;

  const absentCount = attendance.filter(
    (item) => item.status === "Absent"
  ).length;

  const presentCount = attendance.filter(
    (item) =>
      item.status === "Verified" ||
      item.status === "Pending Verification"
  ).length;

  const filteredAttendance = useMemo(() => {
    return attendance.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        item.employee.toLowerCase().includes(search) ||
        item.employeeId.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesLocation =
        locationFilter === "All" || item.location === locationFilter;

      return matchesSearch && matchesStatus && matchesLocation;
    });
  }, [attendance, searchTerm, statusFilter, locationFilter]);

  const handleVerify = (id) => {
    setAttendance((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Verified",
            }
          : item
      )
    );
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Verified":
        return "bg-green-50 text-green-600";

      case "Pending Verification":
        return "bg-yellow-50 text-yellow-600";

      case "Absent":
        return "bg-red-50 text-red-600";

      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <PageHeader
          title="Attendance Verification"
          description="Review and verify attendance records of deployed employees."
        />

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Present */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Present Today</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {presentCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Attendance marked
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <CheckCircle2 size={20} />
              </div>
            </div>
          </div>

          {/* Verified */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Verified</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {verifiedCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Verified by client
                </p>
              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <ClipboardCheck size={20} />
              </div>
            </div>
          </div>

          {/* Pending */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Verification</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {pendingCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Requires your review
                </p>
              </div>

              <div className="rounded-lg bg-yellow-50 p-3 text-yellow-600">
                <Clock3 size={20} />
              </div>
            </div>
          </div>

          {/* Absent */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Absent</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {absentCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  No attendance marked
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
              <Filter size={17} className="text-gray-400" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-[#C51F32]"
              >
                <option value="All">All Status</option>
                <option value="Pending Verification">
                  Pending Verification
                </option>
                <option value="Verified">Verified</option>
                <option value="Absent">Absent</option>
              </select>
            </div>

            {/* Location */}
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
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

        {/* Attendance Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-5 py-4">
            <div>
              <h2 className="font-semibold text-[#111111]">
                Attendance Records
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Review attendance marked by deployed employees.
              </p>
            </div>
          </div>

          {/* Desktop */}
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
                {filteredAttendance.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-gray-50/70"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-[#111111]">
                        {item.employee}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.employeeId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={15} className="text-gray-400" />
                        {item.location}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.date}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.checkIn}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.checkOut}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      {item.status === "Pending Verification" ? (
                        <button
                          type="button"
                          onClick={() => handleVerify(item.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#C51F32] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#a91829]"
                        >
                          <Check size={15} />
                          Verify
                        </button>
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

          {/* Mobile */}
          <div className="divide-y divide-gray-100 md:hidden">
            {filteredAttendance.map((item) => (
              <div key={item.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#111111]">
                      {item.employee}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.employeeId}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={15} className="text-gray-400" />
                    {item.location}
                  </p>

                  <p className="text-sm text-gray-600">
                    <span className="text-gray-400">Date:</span> {item.date}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <p className="text-sm text-gray-600">
                      <span className="text-gray-400">Check In:</span>{" "}
                      {item.checkIn}
                    </p>

                    <p className="text-sm text-gray-600">
                      <span className="text-gray-400">Check Out:</span>{" "}
                      {item.checkOut}
                    </p>
                  </div>
                </div>

                {item.status === "Pending Verification" ? (
                  <button
                    type="button"
                    onClick={() => handleVerify(item.id)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-3 py-2.5 text-sm font-medium text-white transition hover:bg-[#a91829]"
                  >
                    <Check size={16} />
                    Verify Attendance
                  </button>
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
          {filteredAttendance.length === 0 && (
            <div className="px-5 py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <ClipboardCheck size={22} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-[#111111]">
                No attendance records found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filter criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ClientAttendance;
