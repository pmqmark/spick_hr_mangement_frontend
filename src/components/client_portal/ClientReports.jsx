import React, { useMemo, useState } from "react";
import {
  Download,
  FileText,
  Users,
  CheckCircle2,
  XCircle,
  Clock3,
  CalendarDays,
  MapPin,
  Filter,
} from "lucide-react";
import DashboardLayout from "../layout/DashboardLayout";
import PageHeader from "../layout/PageHeader";

function ClientReports() {
  const [dateRange, setDateRange] = useState("Today");
  const [locationFilter, setLocationFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const attendanceData = [
    {
      employeeId: "EMP-001",
      employee: "Arun Kumar",
      location: "Chennai Central",
      date: "01 Sep 2026",
      checkIn: "09:02 AM",
      checkOut: "06:01 PM",
      status: "Approved",
    },
    {
      employeeId: "EMP-002",
      employee: "Suresh Raj",
      location: "Chennai Central",
      date: "01 Sep 2026",
      checkIn: "09:08 AM",
      checkOut: "06:05 PM",
      status: "Approved",
    },
    {
      employeeId: "EMP-003",
      employee: "Vijay Kumar",
      location: "OMR Site",
      date: "01 Sep 2026",
      checkIn: "09:15 AM",
      checkOut: "06:02 PM",
      status: "Pending Approval",
    },
    {
      employeeId: "EMP-004",
      employee: "Ramesh Babu",
      location: "OMR Site",
      date: "01 Sep 2026",
      checkIn: "-",
      checkOut: "-",
      status: "Absent",
    },
    {
      employeeId: "EMP-005",
      employee: "Praveen Kumar",
      location: "Guindy Office",
      date: "01 Sep 2026",
      checkIn: "09:21 AM",
      checkOut: "06:10 PM",
      status: "Approved",
    },
    {
      employeeId: "EMP-006",
      employee: "Manoj S",
      location: "Guindy Office",
      date: "01 Sep 2026",
      checkIn: "09:35 AM",
      checkOut: "-",
      status: "Pending Approval",
    },
  ];

  const locations = [
    ...new Set(attendanceData.map((item) => item.location)),
  ];

  const filteredData = useMemo(() => {
    return attendanceData.filter((item) => {
      const matchesLocation =
        locationFilter === "All" || item.location === locationFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesLocation && matchesStatus;
    });
  }, [locationFilter, statusFilter]);

  const presentCount = filteredData.filter(
    (item) => item.status !== "Absent"
  ).length;

  const approvedCount = filteredData.filter(
    (item) => item.status === "Approved"
  ).length;

  const pendingCount = filteredData.filter(
    (item) => item.status === "Pending Approval"
  ).length;

  const absentCount = filteredData.filter(
    (item) => item.status === "Absent"
  ).length;

  const handleDownload = () => {
    const headers = [
      "Employee ID",
      "Employee",
      "Location",
      "Date",
      "Check In",
      "Check Out",
      "Status",
    ];

    const rows = filteredData.map((item) => [
      item.employeeId,
      item.employee,
      item.location,
      item.date,
      item.checkIn,
      item.checkOut,
      item.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "attendance-report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-50 text-green-600";

      case "Pending Approval":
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
          title="Attendance Reports"
          description="View and download attendance reports for deployed employees."
          action={
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#a91829]"
            >
              <Download size={17} />
              Download Report
            </button>
          }
        />

        {/* Report Filters */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2">
              <CalendarDays size={17} className="text-gray-400" />

              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-[#C51F32]"
              >
                <option value="Today">Today</option>
                <option value="Yesterday">Yesterday</option>
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={17} className="text-gray-400" />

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

            <div className="flex items-center gap-2">
              <Filter size={17} className="text-gray-400" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-[#C51F32]"
              >
                <option value="All">All Status</option>
                <option value="Approved">Approved</option>
                <option value="Pending Approval">
                  Pending Approval
                </option>
                <option value="Absent">Absent</option>
              </select>
            </div>

            <div className="hidden lg:block lg:flex-1" />

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:border-[#C51F32]/30 hover:bg-[#FDF1F3] hover:text-[#C51F32]"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Employees</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {filteredData.length}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  In selected report
                </p>
              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <Users size={20} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Present</p>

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

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Approved</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {approvedCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Approved attendance
                </p>
              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <FileText size={20} />
              </div>
            </div>
          </div>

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

        {/* Report Preview */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-[#111111]">
                Attendance Report
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {dateRange} attendance records
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Clock3 size={15} />
              Generated just now
            </div>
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
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredData.map((item) => (
                  <tr
                    key={item.employeeId}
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-gray-100 md:hidden">
            {filteredData.map((item) => (
              <div key={item.employeeId} className="p-5">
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
                    <span className="text-gray-400">Date:</span>{" "}
                    {item.date}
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
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredData.length === 0 && (
            <div className="px-5 py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <FileText size={22} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-[#111111]">
                No records found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Try changing the report filters.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ClientReports;
