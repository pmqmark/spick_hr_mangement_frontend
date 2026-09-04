import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Search,
  WalletCards,
  FileText,
  Clock3,
  MinusCircle,
  IndianRupee,
  Users,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { PayrollCharts } from "../../pages/reports/ReportCharts";

const payrollData = [
  {
    id: 1,
    employeeId: "EMP001",
    name: "Arun Kumar",
    designation: "Security Guard",
    branch: "Kochi",
    basicSalary: 18000,
    allowances: 3000,
    overtime: 1200,
    deductions: 1800,
    netSalary: 20400,
    status: "Processed",
    payPeriod: "August 2026",
    grossSalary: 22200,
    pf: 1800,
    esi: 0,
    otherDeductions: 0,
    overtimeHours: 10,
    otRate: 120,
    otAmount: 1200,
  },
  {
    id: 2,
    employeeId: "EMP002",
    name: "Rahul Das",
    designation: "Supervisor",
    branch: "Kochi",
    basicSalary: 25000,
    allowances: 5000,
    overtime: 1800,
    deductions: 2500,
    netSalary: 29300,
    status: "Processed",
    payPeriod: "August 2026",
    grossSalary: 31800,
    pf: 2500,
    esi: 0,
    otherDeductions: 0,
    overtimeHours: 12,
    otRate: 150,
    otAmount: 1800,
  },
  {
    id: 3,
    employeeId: "EMP003",
    name: "Vishnu Raj",
    designation: "Security Guard",
    branch: "Thrissur",
    basicSalary: 17000,
    allowances: 2500,
    overtime: 900,
    deductions: 1700,
    netSalary: 18700,
    status: "Pending",
    payPeriod: "August 2026",
    grossSalary: 20400,
    pf: 1700,
    esi: 0,
    otherDeductions: 0,
    overtimeHours: 8,
    otRate: 112.5,
    otAmount: 900,
  },
  {
    id: 4,
    employeeId: "EMP004",
    name: "Suresh Babu",
    designation: "Security Guard",
    branch: "Malappuram",
    basicSalary: 16000,
    allowances: 2200,
    overtime: 600,
    deductions: 1600,
    netSalary: 17200,
    status: "Processed",
    payPeriod: "August 2026",
    grossSalary: 18800,
    pf: 1600,
    esi: 0,
    otherDeductions: 0,
    overtimeHours: 6,
    otRate: 100,
    otAmount: 600,
  },
  {
    id: 5,
    employeeId: "EMP005",
    name: "Muhammed Shafi",
    designation: "Supervisor",
    branch: "Calicut",
    basicSalary: 24000,
    allowances: 4500,
    overtime: 1500,
    deductions: 2400,
    netSalary: 27600,
    status: "Processed",
    payPeriod: "August 2026",
    grossSalary: 30000,
    pf: 2400,
    esi: 0,
    otherDeductions: 0,
    overtimeHours: 10,
    otRate: 150,
    otAmount: 1500,
  },
  {
    id: 6,
    employeeId: "EMP006",
    name: "Nikhil P",
    designation: "Security Guard",
    branch: "Ernakulam",
    basicSalary: 17500,
    allowances: 2800,
    overtime: 750,
    deductions: 1750,
    netSalary: 19300,
    status: "Pending",
    payPeriod: "August 2026",
    grossSalary: 21050,
    pf: 1750,
    esi: 0,
    otherDeductions: 0,
    overtimeHours: 6,
    otRate: 125,
    otAmount: 750,
  },
];

const reportTypes = [
  {
    key: "salary",
    label: "Salary Register",
    description: "View complete salary processing details",
    icon: WalletCards,
  },
  {
    key: "payslip",
    label: "Payslip",
    description: "View employee-wise payslip information",
    icon: FileText,
  },
  {
    key: "overtime",
    label: "Overtime",
    description: "View overtime hours and payments",
    icon: Clock3,
  },
  {
    key: "deduction",
    label: "Deduction",
    description: "View PF, ESI and other deductions",
    icon: MinusCircle,
  },
];

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const escapeCsvValue = (value) => {
  const text = String(value ?? "");

  if (
    text.includes(",") ||
    text.includes('"') ||
    text.includes("\n")
  ) {
    return `"${text.replace(/"/g, '""')}"`;
  }

  return text;
};

function PayrollReports() {
  const navigate = useNavigate();

  const [activeReport, setActiveReport] = useState("salary");
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("All");
  const [status, setStatus] = useState("All");
  const [payPeriod, setPayPeriod] = useState("August 2026");

  const branches = [
    "All",
    ...new Set(payrollData.map((item) => item.branch)),
  ];

  const statuses = [
    "All",
    ...new Set(payrollData.map((item) => item.status)),
  ];

  const filteredData = useMemo(() => {
    return payrollData.filter((item) => {
      const matchesSearch =
        item.employeeId
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.designation
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesBranch =
        branch === "All" || item.branch === branch;

      const matchesStatus =
        status === "All" || item.status === status;

      const matchesPayPeriod =
        payPeriod === "All" || item.payPeriod === payPeriod;

      return (
        matchesSearch &&
        matchesBranch &&
        matchesStatus &&
        matchesPayPeriod
      );
    });
  }, [search, branch, status, payPeriod]);

  const totalEmployees = filteredData.length;

  const totalGross = filteredData.reduce(
    (sum, item) => sum + item.grossSalary,
    0
  );

  const totalDeductions = filteredData.reduce(
    (sum, item) => sum + item.deductions,
    0
  );

  const totalNetSalary = filteredData.reduce(
    (sum, item) => sum + item.netSalary,
    0
  );

  const totalOvertime = filteredData.reduce(
    (sum, item) => sum + item.otAmount,
    0
  );

  const exportCsv = () => {
    let headers = [];
    let rows = [];

    if (activeReport === "salary") {
      headers = [
        "Employee ID",
        "Name",
        "Designation",
        "Branch",
        "Basic Salary",
        "Allowances",
        "Overtime",
        "Deductions",
        "Net Salary",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.designation,
        item.branch,
        item.basicSalary,
        item.allowances,
        item.overtime,
        item.deductions,
        item.netSalary,
        item.status,
      ]);
    }

    if (activeReport === "payslip") {
      headers = [
        "Employee ID",
        "Name",
        "Branch",
        "Pay Period",
        "Gross Salary",
        "Deductions",
        "Net Salary",
        "Payment Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.branch,
        item.payPeriod,
        item.grossSalary,
        item.deductions,
        item.netSalary,
        item.status,
      ]);
    }

    if (activeReport === "overtime") {
      headers = [
        "Employee ID",
        "Name",
        "Branch",
        "Pay Period",
        "Overtime Hours",
        "OT Rate",
        "OT Amount",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.branch,
        item.payPeriod,
        item.overtimeHours,
        item.otRate,
        item.otAmount,
        item.status,
      ]);
    }

    if (activeReport === "deduction") {
      headers = [
        "Employee ID",
        "Name",
        "Branch",
        "PF",
        "ESI",
        "Other Deductions",
        "Total Deduction",
        "Net Salary",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.branch,
        item.pf,
        item.esi,
        item.otherDeductions,
        item.deductions,
        item.netSalary,
        item.status,
      ]);
    }

    const csvContent = [
      headers.map(escapeCsvValue).join(","),
      ...rows.map((row) =>
        row.map(escapeCsvValue).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${activeReport}-payroll-report.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const getReportTitle = () => {
    switch (activeReport) {
      case "salary":
        return "Salary Register";
      case "payslip":
        return "Payslip Report";
      case "overtime":
        return "Overtime Report";
      case "deduction":
        return "Deduction Report";
      default:
        return "Payroll Report";
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

        {/* HEADER */}
        <div className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="mb-2 flex items-center gap-2">
                <WalletCards
                  size={22}
                  className="text-[#C51F32]"
                />

                <span className="text-sm font-medium text-[#C51F32]">
                  Payroll Management
                </span>
              </div>

              <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                Payroll Reports
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Salary, payslip, overtime and deduction reports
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
            icon={Users}
            title="Employees"
            value={totalEmployees}
          />

          <SummaryCard
            icon={IndianRupee}
            title="Gross Salary"
            value={formatCurrency(totalGross)}
          />

          <SummaryCard
            icon={MinusCircle}
            title="Total Deductions"
            value={formatCurrency(totalDeductions)}
          />

          <SummaryCard
            icon={WalletCards}
            title="Net Salary"
            value={formatCurrency(totalNetSalary)}
          />

        </div>
          {/* PAYROLL CHARTS */}
<PayrollCharts data={filteredData} />

        {/* REPORT CATEGORIES */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#111111]">
            Report Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a payroll report to view detailed information.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-4">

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
                    1 Report
                  </span>

                </div>

                <div className="mt-5">

                  <h3 className="text-lg font-semibold text-[#111111]">
                    {report.label}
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

            {/* SEARCH */}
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
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search employee ID, name or designation..."
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />
              </div>
            </div>

            {/* BRANCH */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Branch
              </label>

              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                {branches.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* STATUS */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                {statuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* PAY PERIOD */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Pay Period
              </label>

              <select
                value={payPeriod}
                onChange={(e) => setPayPeriod(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                <option value="August 2026">
                  August 2026
                </option>

                <option value="July 2026">
                  July 2026
                </option>

                <option value="June 2026">
                  June 2026
                </option>

                <option value="All">
                  All Periods
                </option>
              </select>
            </div>

          </div>
        </div>
              
        {/* TABLE */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-200 p-5">

            <h2 className="text-lg font-semibold text-[#111111]">
              {getReportTitle()}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {payPeriod} • {filteredData.length} records
            </p>

          </div>

          <div className="overflow-x-auto">

            {/* SALARY REGISTER */}
            {activeReport === "salary" && (
              <table className="w-full min-w-[1100px] text-left text-sm">

                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Designation</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Basic</th>
                    <th className="px-5 py-3">Allowances</th>
                    <th className="px-5 py-3">Overtime</th>
                    <th className="px-5 py-3">Deductions</th>
                    <th className="px-5 py-3">Net Salary</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-900">
                          {item.name}
                        </div>

                        <div className="text-xs text-gray-500">
                          {item.employeeId}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {item.designation}
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {item.branch}
                      </td>

                      <td className="px-5 py-4 font-medium">
                        {formatCurrency(item.basicSalary)}
                      </td>

                      <td className="px-5 py-4">
                        {formatCurrency(item.allowances)}
                      </td>

                      <td className="px-5 py-4">
                        {formatCurrency(item.overtime)}
                      </td>

                      <td className="px-5 py-4 text-red-600">
                        {formatCurrency(item.deductions)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-900">
                        {formatCurrency(item.netSalary)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            )}

            {/* PAYSLIP */}
            {activeReport === "payslip" && (
              <table className="w-full min-w-[950px] text-left text-sm">

                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Pay Period</th>
                    <th className="px-5 py-3">Gross Salary</th>
                    <th className="px-5 py-3">Deductions</th>
                    <th className="px-5 py-3">Net Salary</th>
                    <th className="px-5 py-3">Payment Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-900">
                          {item.name}
                        </div>

                        <div className="text-xs text-gray-500">
                          {item.employeeId}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {item.branch}
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {item.payPeriod}
                      </td>

                      <td className="px-5 py-4 font-medium">
                        {formatCurrency(item.grossSalary)}
                      </td>

                      <td className="px-5 py-4 text-red-600">
                        {formatCurrency(item.deductions)}
                      </td>

                      <td className="px-5 py-4 font-semibold">
                        {formatCurrency(item.netSalary)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            )}

            {/* OVERTIME */}
            {activeReport === "overtime" && (
              <table className="w-full min-w-[950px] text-left text-sm">

                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Pay Period</th>
                    <th className="px-5 py-3">OT Hours</th>
                    <th className="px-5 py-3">OT Rate</th>
                    <th className="px-5 py-3">OT Amount</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-900">
                          {item.name}
                        </div>

                        <div className="text-xs text-gray-500">
                          {item.employeeId}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        {item.branch}
                      </td>

                      <td className="px-5 py-4">
                        {item.payPeriod}
                      </td>

                      <td className="px-5 py-4 font-medium">
                        {item.overtimeHours} hrs
                      </td>

                      <td className="px-5 py-4">
                        {formatCurrency(item.otRate)}
                      </td>

                      <td className="px-5 py-4 font-semibold">
                        {formatCurrency(item.otAmount)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            )}

            {/* DEDUCTION */}
            {activeReport === "deduction" && (
              <table className="w-full min-w-[1050px] text-left text-sm">

                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">PF</th>
                    <th className="px-5 py-3">ESI</th>
                    <th className="px-5 py-3">Other</th>
                    <th className="px-5 py-3">Total Deduction</th>
                    <th className="px-5 py-3">Net Salary</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-900">
                          {item.name}
                        </div>

                        <div className="text-xs text-gray-500">
                          {item.employeeId}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        {item.branch}
                      </td>

                      <td className="px-5 py-4">
                        {formatCurrency(item.pf)}
                      </td>

                      <td className="px-5 py-4">
                        {formatCurrency(item.esi)}
                      </td>

                      <td className="px-5 py-4">
                        {formatCurrency(item.otherDeductions)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-red-600">
                        {formatCurrency(item.deductions)}
                      </td>

                      <td className="px-5 py-4 font-semibold">
                        {formatCurrency(item.netSalary)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            )}

            {/* EMPTY STATE */}
            {filteredData.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                No payroll records found.
              </div>
            )}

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

function StatusBadge({ status }) {
  const isProcessed = status === "Processed";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        isProcessed
          ? "bg-green-50 text-green-700"
          : "bg-yellow-50 text-yellow-700"
      }`}
    >
      {status}
    </span>
  );
}

export default PayrollReports;