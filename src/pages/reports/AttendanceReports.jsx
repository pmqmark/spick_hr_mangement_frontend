import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Search,
  Clock,
  CalendarCheck,
  AlertCircle,
  Timer,
  FileText,
  Users,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { AttendanceCharts } from "./ReportCharts";

function AttendanceReports() {
  const navigate = useNavigate();

  const [reportType, setReportType] = useState("daily");
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const dailyData = [
    {
      id: 1,
      employeeId: "EMP001",
      name: "Arun Kumar",
      designation: "Security Guard",
      branch: "Kochi",
      date: "2026-09-02",
      checkIn: "08:55 AM",
      checkOut: "05:05 PM",
      status: "Present",
      hours: "8h 10m",
    },
    {
      id: 2,
      employeeId: "EMP002",
      name: "Rahul Das",
      designation: "Security Guard",
      branch: "Kochi",
      date: "2026-09-02",
      checkIn: "09:10 AM",
      checkOut: "05:00 PM",
      status: "Late",
      hours: "7h 50m",
    },
    {
      id: 3,
      employeeId: "EMP003",
      name: "Vishnu Raj",
      designation: "Supervisor",
      branch: "Thrissur",
      date: "2026-09-02",
      checkIn: "08:50 AM",
      checkOut: "05:15 PM",
      status: "Present",
      hours: "8h 25m",
    },
    {
      id: 4,
      employeeId: "EMP004",
      name: "Suresh Babu",
      designation: "Security Guard",
      branch: "Malappuram",
      date: "2026-09-02",
      checkIn: "-",
      checkOut: "-",
      status: "Absent",
      hours: "0h",
    },
    {
      id: 5,
      employeeId: "EMP005",
      name: "Muhammed Shafi",
      designation: "Security Guard",
      branch: "Calicut",
      date: "2026-09-02",
      checkIn: "08:58 AM",
      checkOut: "05:10 PM",
      status: "Present",
      hours: "8h 12m",
    },
  ];

  const monthlyData = [
    {
      id: 1,
      employeeId: "EMP001",
      name: "Arun Kumar",
      designation: "Security Guard",
      branch: "Kochi",
      workingDays: 26,
      presentDays: 24,
      absentDays: 1,
      lateDays: 1,
      attendance: "92.3%",
    },
    {
      id: 2,
      employeeId: "EMP002",
      name: "Rahul Das",
      designation: "Security Guard",
      branch: "Kochi",
      workingDays: 26,
      presentDays: 22,
      absentDays: 2,
      lateDays: 2,
      attendance: "84.6%",
    },
    {
      id: 3,
      employeeId: "EMP003",
      name: "Vishnu Raj",
      designation: "Supervisor",
      branch: "Thrissur",
      workingDays: 26,
      presentDays: 25,
      absentDays: 0,
      lateDays: 1,
      attendance: "96.2%",
    },
    {
      id: 4,
      employeeId: "EMP004",
      name: "Suresh Babu",
      designation: "Security Guard",
      branch: "Malappuram",
      workingDays: 26,
      presentDays: 21,
      absentDays: 3,
      lateDays: 2,
      attendance: "80.8%",
    },
    {
      id: 5,
      employeeId: "EMP005",
      name: "Muhammed Shafi",
      designation: "Security Guard",
      branch: "Calicut",
      workingDays: 26,
      presentDays: 25,
      absentDays: 1,
      lateDays: 0,
      attendance: "96.2%",
    },
  ];

  const lateData = [
    {
      id: 1,
      employeeId: "EMP002",
      name: "Rahul Das",
      branch: "Kochi",
      date: "2026-09-02",
      scheduledTime: "09:00 AM",
      checkIn: "09:10 AM",
      lateBy: "10 mins",
      status: "Late",
    },
    {
      id: 2,
      employeeId: "EMP006",
      name: "Nikhil P",
      branch: "Ernakulam",
      date: "2026-09-01",
      scheduledTime: "09:00 AM",
      checkIn: "09:18 AM",
      lateBy: "18 mins",
      status: "Late",
    },
    {
      id: 3,
      employeeId: "EMP003",
      name: "Vishnu Raj",
      branch: "Thrissur",
      date: "2026-08-31",
      scheduledTime: "09:00 AM",
      checkIn: "09:08 AM",
      lateBy: "8 mins",
      status: "Late",
    },
    {
      id: 4,
      employeeId: "EMP004",
      name: "Suresh Babu",
      branch: "Malappuram",
      date: "2026-08-29",
      scheduledTime: "09:00 AM",
      checkIn: "09:25 AM",
      lateBy: "25 mins",
      status: "Late",
    },
  ];

  const overtimeData = [
    {
      id: 1,
      employeeId: "EMP001",
      name: "Arun Kumar",
      branch: "Kochi",
      date: "2026-09-02",
      regularHours: "8h",
      workedHours: "10h",
      overtime: "2h",
      status: "Approved",
    },
    {
      id: 2,
      employeeId: "EMP003",
      name: "Vishnu Raj",
      branch: "Thrissur",
      date: "2026-09-01",
      regularHours: "8h",
      workedHours: "9h 30m",
      overtime: "1h 30m",
      status: "Approved",
    },
    {
      id: 3,
      employeeId: "EMP005",
      name: "Muhammed Shafi",
      branch: "Calicut",
      date: "2026-08-31",
      regularHours: "8h",
      workedHours: "11h",
      overtime: "3h",
      status: "Pending",
    },
    {
      id: 4,
      employeeId: "EMP006",
      name: "Nikhil P",
      branch: "Ernakulam",
      date: "2026-08-29",
      regularHours: "8h",
      workedHours: "9h",
      overtime: "1h",
      status: "Approved",
    },
  ];

  const reportConfig = {
    daily: {
      title: "Daily Attendance",
      description: "View daily employee attendance records and working hours.",
      count: "1 Report",
      icon: CalendarCheck,
    },
    monthly: {
      title: "Monthly Attendance",
      description: "View monthly attendance summaries for employees.",
      count: "1 Report",
      icon: Clock,
    },
    late: {
      title: "Late Attendance",
      description: "View employees who reported late to work.",
      count: "1 Report",
      icon: AlertCircle,
    },
    overtime: {
      title: "Overtime Report",
      description: "View employee overtime records and working hours.",
      count: "1 Report",
      icon: Timer,
    },
  };

  const reportTypes = [
    {
      key: "daily",
      title: "Daily Attendance",
      description:
        "View daily employee attendance records and working hours.",
      count: "1 Report",
      icon: CalendarCheck,
    },
    {
      key: "monthly",
      title: "Monthly Attendance",
      description:
        "View monthly attendance summaries for employees.",
      count: "1 Report",
      icon: Clock,
    },
    {
      key: "late",
      title: "Late Attendance",
      description:
        "View employees who reported late to work.",
      count: "1 Report",
      icon: AlertCircle,
    },
    {
      key: "overtime",
      title: "Overtime Report",
      description:
        "View employee overtime records and working hours.",
      count: "1 Report",
      icon: Timer,
    },
  ];

  const branches = useMemo(() => {
    const allData = [
      ...dailyData,
      ...monthlyData,
      ...lateData,
      ...overtimeData,
    ];

    return [
      "All",
      ...new Set(allData.map((item) => item.branch)),
    ];
  }, []);

  const currentData = useMemo(() => {
    if (reportType === "daily") return dailyData;
    if (reportType === "monthly") return monthlyData;
    if (reportType === "late") return lateData;
    if (reportType === "overtime") return overtimeData;

    return [];
  }, [reportType]);

  const filteredData = useMemo(() => {
    return currentData.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        item.employeeId.toLowerCase().includes(search) ||
        item.name.toLowerCase().includes(search) ||
        (item.designation &&
          item.designation.toLowerCase().includes(search));

      const matchesBranch =
        branchFilter === "All" || item.branch === branchFilter;

      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;

      const matchesFromDate =
        !fromDate ||
        !item.date ||
        item.date >= fromDate;

      const matchesToDate =
        !toDate ||
        !item.date ||
        item.date <= toDate;

      return (
        matchesSearch &&
        matchesBranch &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate
      );
    });
  }, [
    currentData,
    searchTerm,
    branchFilter,
    statusFilter,
    fromDate,
    toDate,
  ]);

  const totalDaily = dailyData.length;

  const presentToday = dailyData.filter(
    (item) => item.status === "Present"
  ).length;

  const absentToday = dailyData.filter(
    (item) => item.status === "Absent"
  ).length;

  const lateToday = dailyData.filter(
    (item) => item.status === "Late"
  ).length;

  const totalLate = lateData.length;

  const totalOvertime = overtimeData.length;

  const clearFilters = () => {
    setSearchTerm("");
    setBranchFilter("All");
    setStatusFilter("All");
    setFromDate("");
    setToDate("");
  };

  const handleExport = () => {
    let headers = [];
    let rows = [];

    if (reportType === "daily") {
      headers = [
        "Employee ID",
        "Employee",
        "Designation",
        "Branch",
        "Date",
        "Check In",
        "Check Out",
        "Working Hours",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.designation,
        item.branch,
        item.date,
        item.checkIn,
        item.checkOut,
        item.hours,
        item.status,
      ]);
    }

    if (reportType === "monthly") {
      headers = [
        "Employee ID",
        "Employee",
        "Designation",
        "Branch",
        "Working Days",
        "Present",
        "Absent",
        "Late",
        "Attendance",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.designation,
        item.branch,
        item.workingDays,
        item.presentDays,
        item.absentDays,
        item.lateDays,
        item.attendance,
      ]);
    }

    if (reportType === "late") {
      headers = [
        "Employee ID",
        "Employee",
        "Branch",
        "Date",
        "Scheduled",
        "Check In",
        "Late By",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.branch,
        item.date,
        item.scheduledTime,
        item.checkIn,
        item.lateBy,
        item.status,
      ]);
    }

    if (reportType === "overtime") {
      headers = [
        "Employee ID",
        "Employee",
        "Branch",
        "Date",
        "Regular Hours",
        "Worked Hours",
        "Overtime",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.branch,
        item.date,
        item.regularHours,
        item.workedHours,
        item.overtime,
        item.status,
      ]);
    }

    const escapeCsvValue = (value) => {
      const stringValue = String(value ?? "");

      if (
        stringValue.includes(",") ||
        stringValue.includes('"') ||
        stringValue.includes("\n")
      ) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }

      return stringValue;
    };

    const csv = [
      headers.map(escapeCsvValue).join(","),
      ...rows.map((row) =>
        row.map(escapeCsvValue).join(",")
      ),
    ].join("\n");

    const blob = new Blob(["\ufeff" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${reportType}-attendance-report.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const getStatusOptions = () => {
    if (reportType === "daily") {
      return ["All", "Present", "Absent", "Late"];
    }

    if (reportType === "late") {
      return ["All", "Late"];
    }

    if (reportType === "overtime") {
      return ["All", "Approved", "Pending"];
    }

    return ["All"];
  };

  const getReportTitle = () => {
    return reportConfig[reportType].title;
  };

  const getReportDescription = () => {
    return reportConfig[reportType].description;
  };

  const renderTableHeader = () => {
    if (reportType === "daily") {
      return (
        <tr>
          <th className="px-5 py-3">Employee</th>
          <th className="px-5 py-3">Designation</th>
          <th className="px-5 py-3">Branch</th>
          <th className="px-5 py-3">Date</th>
          <th className="px-5 py-3">Check In</th>
          <th className="px-5 py-3">Check Out</th>
          <th className="px-5 py-3">Working Hours</th>
          <th className="px-5 py-3">Status</th>
        </tr>
      );
    }

    if (reportType === "monthly") {
      return (
        <tr>
          <th className="px-5 py-3">Employee</th>
          <th className="px-5 py-3">Designation</th>
          <th className="px-5 py-3">Branch</th>
          <th className="px-5 py-3">Working Days</th>
          <th className="px-5 py-3">Present</th>
          <th className="px-5 py-3">Absent</th>
          <th className="px-5 py-3">Late</th>
          <th className="px-5 py-3">Attendance</th>
        </tr>
      );
    }

    if (reportType === "late") {
      return (
        <tr>
          <th className="px-5 py-3">Employee</th>
          <th className="px-5 py-3">Branch</th>
          <th className="px-5 py-3">Date</th>
          <th className="px-5 py-3">Scheduled</th>
          <th className="px-5 py-3">Check In</th>
          <th className="px-5 py-3">Late By</th>
          <th className="px-5 py-3">Status</th>
        </tr>
      );
    }

    return (
      <tr>
        <th className="px-5 py-3">Employee</th>
        <th className="px-5 py-3">Branch</th>
        <th className="px-5 py-3">Date</th>
        <th className="px-5 py-3">Regular Hours</th>
        <th className="px-5 py-3">Worked Hours</th>
        <th className="px-5 py-3">Overtime</th>
        <th className="px-5 py-3">Status</th>
      </tr>
    );
  };

  const renderTableRow = (item) => {
    if (reportType === "daily") {
      return (
        <>
          <td className="px-5 py-4">
            <EmployeeCell item={item} />
          </td>

          <td className="px-5 py-4">
            {item.designation}
          </td>

          <td className="px-5 py-4">
            {item.branch}
          </td>

          <td className="px-5 py-4">
            {item.date}
          </td>

          <td className="px-5 py-4">
            {item.checkIn}
          </td>

          <td className="px-5 py-4">
            {item.checkOut}
          </td>

          <td className="px-5 py-4 font-medium">
            {item.hours}
          </td>

          <td className="px-5 py-4">
            <StatusBadge status={item.status} />
          </td>
        </>
      );
    }

    if (reportType === "monthly") {
      return (
        <>
          <td className="px-5 py-4">
            <EmployeeCell item={item} />
          </td>

          <td className="px-5 py-4">
            {item.designation}
          </td>

          <td className="px-5 py-4">
            {item.branch}
          </td>

          <td className="px-5 py-4">
            {item.workingDays}
          </td>

          <td className="px-5 py-4">
            {item.presentDays}
          </td>

          <td className="px-5 py-4">
            {item.absentDays}
          </td>

          <td className="px-5 py-4">
            {item.lateDays}
          </td>

          <td className="px-5 py-4 font-semibold">
            {item.attendance}
          </td>
        </>
      );
    }

    if (reportType === "late") {
      return (
        <>
          <td className="px-5 py-4">
            <EmployeeCell item={item} />
          </td>

          <td className="px-5 py-4">
            {item.branch}
          </td>

          <td className="px-5 py-4">
            {item.date}
          </td>

          <td className="px-5 py-4">
            {item.scheduledTime}
          </td>

          <td className="px-5 py-4">
            {item.checkIn}
          </td>

          <td className="px-5 py-4 font-medium text-[#C51F32]">
            {item.lateBy}
          </td>

          <td className="px-5 py-4">
            <StatusBadge status={item.status} />
          </td>
        </>
      );
    }

    return (
      <>
        <td className="px-5 py-4">
          <EmployeeCell item={item} />
        </td>

        <td className="px-5 py-4">
          {item.branch}
        </td>

        <td className="px-5 py-4">
          {item.date}
        </td>

        <td className="px-5 py-4">
          {item.regularHours}
        </td>

        <td className="px-5 py-4">
          {item.workedHours}
        </td>

        <td className="px-5 py-4 font-semibold">
          {item.overtime}
        </td>

        <td className="px-5 py-4">
          <StatusBadge status={item.status} />
        </td>
      </>
    );
  };

  const CurrentIcon = reportConfig[reportType].icon;

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        {/* HEADER */}
        <div className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <CalendarCheck
                  size={22}
                  className="text-[#C51F32]"
                />

                <span className="text-sm font-medium text-[#C51F32]">
                  Attendance Management
                </span>
              </div>

              <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                Attendance Reports
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                View daily, monthly, late attendance, and overtime reports.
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
            title="Today's Records"
            value={totalDaily}
          />

          <SummaryCard
            icon={CalendarCheck}
            title="Present Today"
            value={presentToday}
          />

          <SummaryCard
            icon={AlertCircle}
            title="Late Records"
            value={totalLate}
          />

          <SummaryCard
            icon={Timer}
            title="Overtime Records"
            value={totalOvertime}
          />
        </div>
<AttendanceCharts data={filteredData} />
        {/* REPORT CATEGORIES */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#111111]">
            Report Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select an attendance report to view detailed information.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            const active = reportType === report.key;

            return (
              <button
                key={report.key}
                onClick={() => {
                  setReportType(report.key);
                  setStatusFilter("All");
                }}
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

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Search
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  placeholder="Search employee ID or name..."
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
                    {item}
                  </option>
                ))}
              </select>
            </div>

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
                {getStatusOptions().map((status) => (
                  <option key={status} value={status}>
                    {status === "All"
                      ? "All Status"
                      : status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                From Date
              </label>

              <input
                type="date"
                value={fromDate}
                onChange={(e) =>
                  setFromDate(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                To Date
              </label>

              <input
                type="date"
                value={toDate}
                onChange={(e) =>
                  setToDate(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 p-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3]">
                    <CurrentIcon
                      size={18}
                      className="text-[#C51F32]"
                    />
                  </div>

                  <h2 className="text-lg font-semibold text-[#111111]">
                    {getReportTitle()}
                  </h2>
                </div>

                <p className="mt-2 text-sm text-gray-500">
                  {getReportDescription()}
                </p>
              </div>

              <p className="text-sm text-gray-500">
                {filteredData.length} records
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                {renderTableHeader()}
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredData.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50"
                  >
                    {renderTableRow(item)}
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredData.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                No attendance records found.
              </div>
            )}
          </div>
        </div>

        {/* ATTENDANCE STATISTICS */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            icon={CalendarCheck}
            title="Present Today"
            value={presentToday}
          />

          <SummaryCard
            icon={AlertCircle}
            title="Absent Today"
            value={absentToday}
          />

          <SummaryCard
            icon={Clock}
            title="Late Records"
            value={lateToday}
          />

          <SummaryCard
            icon={Timer}
            title="Overtime Records"
            value={totalOvertime}
          />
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
                Attendance Reports
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                Use these reports to monitor employee attendance,
                late arrivals, working hours, overtime, and monthly
                attendance performance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function EmployeeCell({ item }) {
  return (
    <div>
      <div className="font-medium text-gray-900">
        {item.name}
      </div>

      <div className="text-xs text-gray-500">
        {item.employeeId}
      </div>
    </div>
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

function StatusBadge({ status }) {
  const statusClasses = {
    Present: "bg-green-50 text-green-700",
    Approved: "bg-green-50 text-green-700",
    Late: "bg-yellow-50 text-yellow-700",
    Pending: "bg-yellow-50 text-yellow-700",
    Absent: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        statusClasses[status] ||
        "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

export default AttendanceReports;