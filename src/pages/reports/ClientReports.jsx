import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Search,
  UserRound,
  CalendarCheck,
  MapPinned,
  FileText,
  Users,
  CheckCircle2,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { ClientCharts } from "../../pages/reports/ReportCharts";

function ClientReports() {
  const navigate = useNavigate();

  const [activeReport, setActiveReport] = useState("attendance");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [period, setPeriod] = useState("August 2026");

  const clientData = [
    {
      id: 1,
      client: "ABC Industries",
      employeeId: "EMP001",
      employee: "Arun Kumar",
      venue: "ABC Factory",
      branch: "Kochi",
      present: 24,
      absent: 1,
      deploymentStatus: "Active",
      approvalStatus: "Approved",
    },
    {
      id: 2,
      client: "ABC Industries",
      employeeId: "EMP002",
      employee: "Rahul Das",
      venue: "ABC Factory",
      branch: "Kochi",
      present: 25,
      absent: 0,
      deploymentStatus: "Active",
      approvalStatus: "Approved",
    },
    {
      id: 3,
      client: "Metro Mall",
      employeeId: "EMP003",
      employee: "Vishnu Raj",
      venue: "Metro Mall",
      branch: "Thrissur",
      present: 22,
      absent: 3,
      deploymentStatus: "Active",
      approvalStatus: "Pending",
    },
    {
      id: 4,
      client: "Secure Finance",
      employeeId: "EMP004",
      employee: "Suresh Babu",
      venue: "Secure Finance HQ",
      branch: "Malappuram",
      present: 23,
      absent: 2,
      deploymentStatus: "Active",
      approvalStatus: "Approved",
    },
    {
      id: 5,
      client: "Tech Park",
      employeeId: "EMP005",
      employee: "Muhammed Shafi",
      venue: "Tech Park Block A",
      branch: "Calicut",
      present: 25,
      absent: 0,
      deploymentStatus: "Active",
      approvalStatus: "Approved",
    },
    {
      id: 6,
      client: "City Hospital",
      employeeId: "EMP006",
      employee: "Nikhil P",
      venue: "City Hospital",
      branch: "Ernakulam",
      present: 21,
      absent: 4,
      deploymentStatus: "Inactive",
      approvalStatus: "Pending",
    },
  ];

  const reportTypes = [
    {
      key: "attendance",
      title: "Client-wise Attendance",
      description:
        "View attendance records grouped by client.",
      count: "1 Report",
      icon: CalendarCheck,
    },
    {
      key: "deployment",
      title: "Client Deployment",
      description:
        "View employees deployed under each client.",
      count: "1 Report",
      icon: MapPinned,
    },
    {
      key: "approval",
      title: "Attendance Approval",
      description:
        "View attendance approval status for clients.",
      count: "1 Report",
      icon: CheckCircle2,
    },
  ];

  const filteredData = useMemo(() => {
    return clientData.filter((item) => {
      const matchesSearch =
        item.client.toLowerCase().includes(search.toLowerCase()) ||
        item.employee.toLowerCase().includes(search.toLowerCase()) ||
        item.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        item.venue.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" ||
        item.approvalStatus === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const totalClients = new Set(
    filteredData.map((item) => item.client)
  ).size;

  const totalEmployees = filteredData.length;

  const totalPresent = filteredData.reduce(
    (sum, item) => sum + item.present,
    0
  );

  const approvedCount = filteredData.filter(
    (item) => item.approvalStatus === "Approved"
  ).length;

  const exportCsv = () => {
    let headers = [];
    let rows = [];

    if (activeReport === "attendance") {
      headers = [
        "Client",
        "Employee ID",
        "Employee",
        "Venue",
        "Branch",
        "Present Days",
        "Absent Days",
      ];

      rows = filteredData.map((item) => [
        item.client,
        item.employeeId,
        item.employee,
        item.venue,
        item.branch,
        item.present,
        item.absent,
      ]);
    }

    if (activeReport === "deployment") {
      headers = [
        "Client",
        "Employee ID",
        "Employee",
        "Venue",
        "Branch",
        "Deployment Status",
      ];

      rows = filteredData.map((item) => [
        item.client,
        item.employeeId,
        item.employee,
        item.venue,
        item.branch,
        item.deploymentStatus,
      ]);
    }

    if (activeReport === "approval") {
      headers = [
        "Client",
        "Employee ID",
        "Employee",
        "Venue",
        "Approval Status",
      ];

      rows = filteredData.map((item) => [
        item.client,
        item.employeeId,
        item.employee,
        item.venue,
        item.approvalStatus,
      ]);
    }

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${activeReport}-client-report.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        {/* HEADER */}
        <div className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <UserRound
                  size={22}
                  className="text-[#C51F32]"
                />

                <span className="text-sm font-medium text-[#C51F32]">
                  Client Management
                </span>
              </div>

              <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                Client Reports
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                View client attendance, deployment, and approval reports.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => navigate("/reports")}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <ArrowLeft size={17} />
                Back
              </button>

              <button
                onClick={exportCsv}
                className="flex items-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#a91829]"
              >
                <Download size={17} />
                Export CSV
              </button>
            </div>
          </div>
        </div>

        {/* SUMMARY */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            icon={UserRound}
            title="Clients"
            value={totalClients}
          />

          <SummaryCard
            icon={Users}
            title="Employees"
            value={totalEmployees}
          />

          <SummaryCard
            icon={CalendarCheck}
            title="Present Records"
            value={totalPresent}
          />

          <SummaryCard
            icon={CheckCircle2}
            title="Approved"
            value={approvedCount}
          />
        </div>
           {/* CLIENT CHARTS */}
<ClientCharts data={filteredData} />

        {/* REPORT CATEGORIES */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#111111]">
            Report Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a client report to view detailed information.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            const active = activeReport === report.key;

            return (
              <button
                key={report.key}
                onClick={() => setActiveReport(report.key)}
                className={`group rounded-xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                  active
                    ? "border-[#C51F32]"
                    : "border-gray-200"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF1F3]">
                    <Icon
                      size={23}
                      className="text-[#C51F32]"
                    />
                  </div>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {report.count}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-lg font-semibold text-[#111111]">
                    {report.title}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-500">
                    {report.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* FILTERS */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-[#111111]">
            Filters
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Search
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search client, employee or venue..."
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C51F32]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Approval Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                <option>All</option>
                <option>Approved</option>
                <option>Pending</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Period
              </label>

              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                <option>August 2026</option>
                <option>July 2026</option>
                <option>June 2026</option>
              </select>
            </div>
          </div>
        </div>
       
        {/* TABLE */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 p-5">
            <h2 className="text-lg font-semibold text-[#111111]">
              {activeReport === "attendance"
                ? "Client-wise Attendance"
                : activeReport === "deployment"
                ? "Client Deployment"
                : "Attendance Approval"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {period} • {filteredData.length} records
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                {activeReport === "attendance" && (
                  <tr>
                    <th className="px-5 py-3">Client</th>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Venue</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Present</th>
                    <th className="px-5 py-3">Absent</th>
                  </tr>
                )}

                {activeReport === "deployment" && (
                  <tr>
                    <th className="px-5 py-3">Client</th>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Venue</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Deployment Status</th>
                  </tr>
                )}

                {activeReport === "approval" && (
                  <tr>
                    <th className="px-5 py-3">Client</th>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Venue</th>
                    <th className="px-5 py-3">Approval Status</th>
                  </tr>
                )}
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredData.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="font-medium text-gray-900">
                        {item.client}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="font-medium text-gray-900">
                        {item.employee}
                      </div>

                      <div className="text-xs text-gray-500">
                        {item.employeeId}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      {item.venue}
                    </td>

                    <td className="px-5 py-4">
                      {item.branch}
                    </td>

                    {activeReport === "attendance" && (
                      <>
                        <td className="px-5 py-4 font-medium text-green-700">
                          {item.present}
                        </td>

                        <td className="px-5 py-4 font-medium text-red-600">
                          {item.absent}
                        </td>
                      </>
                    )}

                    {activeReport === "deployment" && (
                      <td className="px-5 py-4">
                        <StatusBadge
                          status={item.deploymentStatus}
                        />
                      </td>
                    )}

                    {activeReport === "approval" && (
                      <td className="px-5 py-4">
                        <StatusBadge
                          status={item.approvalStatus}
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredData.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                No client records found.
              </div>
            )}
          </div>
        </div>

        {/* INFORMATION */}
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDF1F3]">
              <FileText
                size={19}
                className="text-[#C51F32]"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#111111]">
                Client Reports
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                Use these reports to monitor client-wise attendance,
                employee deployment, and attendance approval status.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function SummaryCard({ icon: Icon, title, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3]">
          <Icon
            size={21}
            className="text-[#C51F32]"
          />
        </div>

        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <p className="text-2xl font-semibold text-[#111111]">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const isApproved =
    status === "Approved" || status === "Active";

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        isApproved
          ? "bg-green-50 text-green-700"
          : "bg-yellow-50 text-yellow-700"
      }`}
    >
      {status}
    </span>
  );
}

export default ClientReports;

