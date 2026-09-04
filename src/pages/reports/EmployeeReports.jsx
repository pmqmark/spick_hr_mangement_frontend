import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Search,
  Users,
  UserPlus,
  UserMinus,
  FileText,
  Eye,
  Calendar,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { EmployeeCharts } from "./ReportCharts";

function EmployeeReports() {
  const navigate = useNavigate();

  const [reportType, setReportType] = useState("employee-master");
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Sample Employee Master Data
  const employeeData = [
    {
      id: "EMP001",
      name: "Arun Kumar",
      phone: "9876543210",
      designation: "Security Guard",
      branch: "Kochi",
      joiningDate: "2025-01-15",
      status: "Active",
    },
    {
      id: "EMP002",
      name: "Rahul Raj",
      phone: "9876543211",
      designation: "Supervisor",
      branch: "Ernakulam",
      joiningDate: "2025-02-10",
      status: "Active",
    },
    {
      id: "EMP003",
      name: "Vishnu S",
      phone: "9876543212",
      designation: "Security Guard",
      branch: "Kozhikode",
      joiningDate: "2025-03-05",
      status: "Active",
    },
    {
      id: "EMP004",
      name: "Sanjay Kumar",
      phone: "9876543213",
      designation: "Security Guard",
      branch: "Kochi",
      joiningDate: "2024-11-20",
      status: "Inactive",
    },
    {
      id: "EMP005",
      name: "Nikhil P",
      phone: "9876543214",
      designation: "Supervisor",
      branch: "Thrissur",
      joiningDate: "2025-04-18",
      status: "Active",
    },
  ];

  // Joining Report Data
  const joiningData = [
    {
      id: "EMP006",
      name: "Akhil Raj",
      designation: "Security Guard",
      branch: "Kochi",
      joiningDate: "2025-06-01",
      joiningType: "New Joining",
    },
    {
      id: "EMP007",
      name: "Jithin K",
      designation: "Security Guard",
      branch: "Ernakulam",
      joiningDate: "2025-06-05",
      joiningType: "New Joining",
    },
    {
      id: "EMP008",
      name: "Fahad M",
      designation: "Supervisor",
      branch: "Kozhikode",
      joiningDate: "2025-06-12",
      joiningType: "New Joining",
    },
    {
      id: "EMP009",
      name: "Abhishek P",
      designation: "Security Guard",
      branch: "Thrissur",
      joiningDate: "2025-06-18",
      joiningType: "Rejoining",
    },
  ];

  // Withdrawal Report Data
  const withdrawalData = [
    {
      id: "EMP010",
      name: "Manoj K",
      designation: "Security Guard",
      branch: "Kochi",
      joiningDate: "2023-08-10",
      withdrawalDate: "2025-05-15",
      reason: "Resigned",
    },
    {
      id: "EMP011",
      name: "Suresh B",
      designation: "Security Guard",
      branch: "Ernakulam",
      joiningDate: "2024-01-20",
      withdrawalDate: "2025-05-22",
      reason: "Personal Reasons",
    },
    {
      id: "EMP012",
      name: "Ramesh P",
      designation: "Supervisor",
      branch: "Kozhikode",
      joiningDate: "2023-06-15",
      withdrawalDate: "2025-06-02",
      reason: "Termination",
    },
  ];

  // Report Configuration
  const reportConfig = {
    "employee-master": {
      title: "Employee Master Report",
      description:
        "Complete employee information and current status.",
      icon: Users,
    },
    joining: {
      title: "Employee Joining Report",
      description:
        "Employee joining and rejoining records.",
      icon: UserPlus,
    },
    withdrawal: {
      title: "Employee Withdrawal Report",
      description:
        "Employee withdrawal and separation records.",
      icon: UserMinus,
    },
  };

  const reportTypes = [
    {
      key: "employee-master",
      title: "Employee Master",
      description: "Complete employee records",
      count: "1 Report",
      icon: Users,
    },
    {
      key: "joining",
      title: "Joining Report",
      description: "Joining and rejoining records",
      count: "1 Report",
      icon: UserPlus,
    },
    {
      key: "withdrawal",
      title: "Withdrawal Report",
      description: "Employee separation records",
      count: "1 Report",
      icon: UserMinus,
    },
  ];

  const currentReport = reportConfig[reportType];
  const ReportIcon = currentReport.icon;

  // Branches
  const branches = [
    "All",
    ...new Set(
      [...employeeData, ...joiningData, ...withdrawalData].map(
        (employee) => employee.branch
      )
    ),
  ];

  // Filter Data
  const filteredData = useMemo(() => {
    let data = [];

    if (reportType === "employee-master") {
      data = employeeData;
    } else if (reportType === "joining") {
      data = joiningData;
    } else {
      data = withdrawalData;
    }

    return data.filter((employee) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        !search ||
        employee.id.toLowerCase().includes(search) ||
        employee.name.toLowerCase().includes(search) ||
        employee.designation.toLowerCase().includes(search);

      const matchesBranch =
        branchFilter === "All" ||
        employee.branch === branchFilter;

      const matchesStatus =
        statusFilter === "All" ||
        employee.status === statusFilter;

      let matchesDate = true;

      const selectedDate =
        reportType === "withdrawal"
          ? employee.withdrawalDate
          : employee.joiningDate;

      if (fromDate && selectedDate < fromDate) {
        matchesDate = false;
      }

      if (toDate && selectedDate > toDate) {
        matchesDate = false;
      }

      return (
        matchesSearch &&
        matchesBranch &&
        matchesStatus &&
        matchesDate
      );
    });
  }, [
    reportType,
    searchTerm,
    branchFilter,
    statusFilter,
    fromDate,
    toDate,
  ]);

  // Summary Values
  const totalEmployees = employeeData.length;

  const activeEmployees = employeeData.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employeeData.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const totalJoining = joiningData.length;
  const totalWithdrawal = withdrawalData.length;

  // Export
  const handleExport = () => {
    if (!filteredData.length) {
      alert("No data available to export.");
      return;
    }

    let headers = [];
    let rows = [];

    if (reportType === "employee-master") {
      headers = [
        "Employee ID",
        "Name",
        "Phone",
        "Designation",
        "Branch",
        "Joining Date",
        "Status",
      ];

      rows = filteredData.map((employee) => [
        employee.id,
        employee.name,
        employee.phone,
        employee.designation,
        employee.branch,
        employee.joiningDate,
        employee.status,
      ]);
    } else if (reportType === "joining") {
      headers = [
        "Employee ID",
        "Name",
        "Designation",
        "Branch",
        "Joining Date",
        "Joining Type",
      ];

      rows = filteredData.map((employee) => [
        employee.id,
        employee.name,
        employee.designation,
        employee.branch,
        employee.joiningDate,
        employee.joiningType,
      ]);
    } else {
      headers = [
        "Employee ID",
        "Name",
        "Designation",
        "Branch",
        "Joining Date",
        "Withdrawal Date",
        "Reason",
      ];

      rows = filteredData.map((employee) => [
        employee.id,
        employee.name,
        employee.designation,
        employee.branch,
        employee.joiningDate,
        employee.withdrawalDate,
        employee.reason,
      ]);
    }

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map(
            (value) =>
              `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${reportType}-report.csv`;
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
                <Users
                  size={22}
                  className="text-[#C51F32]"
                />

                <span className="text-sm font-medium text-[#C51F32]">
                  Employee Management
                </span>
              </div>

              <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                Employee Reports
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                View and manage employee-related reports.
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
                onClick={handleExport}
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
            icon={Users}
            title="Total Employees"
            value={totalEmployees}
          />

          <SummaryCard
            icon={UserPlus}
            title="Active Employees"
            value={activeEmployees}
          />

          <SummaryCard
            icon={UserMinus}
            title="Inactive Employees"
            value={inactiveEmployees}
          />

          <SummaryCard
            icon={FileText}
            title="Total Joining"
            value={totalJoining}
          />

        </div>
        <EmployeeCharts
  data={filteredData}
  joiningData={joiningData}
/>

        {/* REPORT TYPES */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#111111]">
            Report Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select an employee report to view detailed information.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-3">

          {reportTypes.map((report) => {
            const Icon = report.icon;
            const active = reportType === report.key;

            return (
              <button
                key={report.key}
                onClick={() => setReportType(report.key)}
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
                  type="text"
                  placeholder="Search employee ID, name..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Branch
              </label>

              <select
                value={branchFilter}
                onChange={(e) =>
                  setBranchFilter(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                {branches.map((item) => (
                  <option key={item} value={item}>
                    {item === "All"
                      ? "All Branches"
                      : item}
                  </option>
                ))}
              </select>
            </div>

            {reportType === "employee-master" && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Status
                </label>

                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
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
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                From Date
              </label>

              <div className="relative">
                <Calendar
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) =>
                    setFromDate(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C51F32]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                To Date
              </label>

              <div className="relative">
                <Calendar
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="date"
                  value={toDate}
                  onChange={(e) =>
                    setToDate(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C51F32]"
                />
              </div>
            </div>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-200 p-5">

            <h2 className="text-lg font-semibold text-[#111111]">
              {currentReport.title}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {currentReport.description} •{" "}
              {filteredData.length} records
            </p>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px] text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>

                  <th className="px-5 py-3">
                    Employee
                  </th>

                  <th className="px-5 py-3">
                    Designation
                  </th>

                  <th className="px-5 py-3">
                    Branch
                  </th>

                  <th className="px-5 py-3">
                    {reportType === "withdrawal"
                      ? "Withdrawal Date"
                      : "Joining Date"}
                  </th>

                  {reportType === "employee-master" && (
                    <th className="px-5 py-3">
                      Phone
                    </th>
                  )}

                  <th className="px-5 py-3">
                    {reportType === "employee-master"
                      ? "Status"
                      : reportType === "joining"
                      ? "Joining Type"
                      : "Reason"}
                  </th>

                  <th className="px-5 py-3 text-right">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredData.map((employee) => (
                  <tr
                    key={employee.id}
                    className="hover:bg-gray-50"
                  >

                    <td className="px-5 py-4">
                      <div>
                        <div className="font-medium text-gray-900">
                          {employee.name}
                        </div>

                        <div className="text-xs text-gray-500">
                          {employee.id}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {employee.designation}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {employee.branch}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {reportType === "withdrawal"
                        ? employee.withdrawalDate
                        : employee.joiningDate}
                    </td>

                    {reportType === "employee-master" && (
                      <td className="px-5 py-4 text-gray-600">
                        {employee.phone}
                      </td>
                    )}

                    <td className="px-5 py-4">

                      {reportType === "employee-master" ? (
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            employee.status === "Active"
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {employee.status}
                        </span>
                      ) : reportType === "joining" ? (
                        <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                          {employee.joiningType}
                        </span>
                      ) : (
                        <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700">
                          {employee.reason}
                        </span>
                      )}

                    </td>

                    <td className="px-5 py-4 text-right">

                      <button
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                        title="View Employee"
                      >
                        <Eye size={17} />
                      </button>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

            {filteredData.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                No employee records found.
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
                Employee Reports
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                View employee master information, joining and
                rejoining records, and employee withdrawal or
                separation records.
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
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <p className="text-xl font-semibold text-[#111111]">
            {value}
          </p>
        </div>

      </div>
    </div>
  );
}

export default EmployeeReports;