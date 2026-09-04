import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Search,
  Landmark,
  FileText,
  Users,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { StatutoryCharts } from "../../pages/reports/ReportCharts";

function StatutoryReports() {
  const navigate = useNavigate();

  const [activeReport, setActiveReport] = useState("pf");
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("All");
  const [period, setPeriod] = useState("August 2026");

  const statutoryData = [
    {
      id: 1,
      employeeId: "EMP001",
      name: "Arun Kumar",
      branch: "Kochi",
      basicSalary: 18000,
      pfEmployee: 1800,
      pfEmployer: 1800,
      pfTotal: 3600,
      esiEmployee: 0,
      esiEmployer: 0,
      esiTotal: 0,
      status: "Submitted",
    },
    {
      id: 2,
      employeeId: "EMP002",
      name: "Rahul Das",
      branch: "Kochi",
      basicSalary: 25000,
      pfEmployee: 2500,
      pfEmployer: 2500,
      pfTotal: 5000,
      esiEmployee: 0,
      esiEmployer: 0,
      esiTotal: 0,
      status: "Submitted",
    },
    {
      id: 3,
      employeeId: "EMP003",
      name: "Vishnu Raj",
      branch: "Thrissur",
      basicSalary: 17000,
      pfEmployee: 1700,
      pfEmployer: 1700,
      pfTotal: 3400,
      esiEmployee: 153,
      esiEmployer: 553,
      esiTotal: 706,
      status: "Pending",
    },
    {
      id: 4,
      employeeId: "EMP004",
      name: "Suresh Babu",
      branch: "Malappuram",
      basicSalary: 16000,
      pfEmployee: 1600,
      pfEmployer: 1600,
      pfTotal: 3200,
      esiEmployee: 144,
      esiEmployer: 520,
      esiTotal: 664,
      status: "Submitted",
    },
    {
      id: 5,
      employeeId: "EMP005",
      name: "Muhammed Shafi",
      branch: "Calicut",
      basicSalary: 24000,
      pfEmployee: 2400,
      pfEmployer: 2400,
      pfTotal: 4800,
      esiEmployee: 0,
      esiEmployer: 0,
      esiTotal: 0,
      status: "Submitted",
    },
    {
      id: 6,
      employeeId: "EMP006",
      name: "Nikhil P",
      branch: "Ernakulam",
      basicSalary: 17500,
      pfEmployee: 1750,
      pfEmployer: 1750,
      pfTotal: 3500,
      esiEmployee: 157.5,
      esiEmployer: 568.75,
      esiTotal: 726.25,
      status: "Pending",
    },
  ];

  const reportTypes = [
    {
      key: "pf",
      title: "PF Contribution",
      description: "View employee and employer PF contributions.",
      count: "1 Report",
      icon: Landmark,
    },
    {
      key: "esi",
      title: "ESI Contribution",
      description: "View employee and employer ESI contributions.",
      count: "1 Report",
      icon: ShieldCheck,
    },
    {
      key: "summary",
      title: "Statutory Summary",
      description: "View consolidated PF and ESI statutory information.",
      count: "1 Report",
      icon: FileText,
    },
  ];

  const branches = [
    "All",
    ...new Set(statutoryData.map((item) => item.branch)),
  ];

  const filteredData = useMemo(() => {
    return statutoryData.filter((item) => {
      const matchesSearch =
        item.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        item.name.toLowerCase().includes(search.toLowerCase());

      const matchesBranch =
        branch === "All" || item.branch === branch;

      return matchesSearch && matchesBranch;
    });
  }, [search, branch]);

  const totalEmployees = filteredData.length;

  const totalPF = filteredData.reduce(
    (sum, item) => sum + item.pfTotal,
    0
  );

  const totalESI = filteredData.reduce(
    (sum, item) => sum + item.esiTotal,
    0
  );

  const totalContribution = totalPF + totalESI;

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const exportCsv = () => {
    let headers = [];
    let rows = [];

    if (activeReport === "pf") {
      headers = [
        "Employee ID",
        "Name",
        "Branch",
        "Basic Salary",
        "Employee PF",
        "Employer PF",
        "Total PF",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.branch,
        item.basicSalary,
        item.pfEmployee,
        item.pfEmployer,
        item.pfTotal,
        item.status,
      ]);
    }

    if (activeReport === "esi") {
      headers = [
        "Employee ID",
        "Name",
        "Branch",
        "Basic Salary",
        "Employee ESI",
        "Employer ESI",
        "Total ESI",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.branch,
        item.basicSalary,
        item.esiEmployee,
        item.esiEmployer,
        item.esiTotal,
        item.status,
      ]);
    }

    if (activeReport === "summary") {
      headers = [
        "Employee ID",
        "Name",
        "Branch",
        "Basic Salary",
        "Total PF",
        "Total ESI",
        "Total Contribution",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.name,
        item.branch,
        item.basicSalary,
        item.pfTotal,
        item.esiTotal,
        item.pfTotal + item.esiTotal,
        item.status,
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
    link.download = `${activeReport}-statutory-report.csv`;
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
                <Landmark
                  size={22}
                  className="text-[#C51F32]"
                />

                <span className="text-sm font-medium text-[#C51F32]">
                  Statutory Compliance
                </span>
              </div>

              <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                PF & ESI Reports
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                View PF contributions, ESI contributions, and statutory summaries.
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
            icon={Landmark}
            title="Total PF"
            value={formatCurrency(totalPF)}
          />

          <SummaryCard
            icon={ShieldCheck}
            title="Total ESI"
            value={formatCurrency(totalESI)}
          />

          <SummaryCard
            icon={IndianRupee}
            title="Total Contribution"
            value={formatCurrency(totalContribution)}
          />
        </div>
 {/* STATUTORY CHARTS */}
<StatutoryCharts data={filteredData} />
        {/* REPORT TYPES */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#111111]">
            Report Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a statutory report to view detailed information.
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
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                {branches.map((item) => (
                  <option key={item}>{item}</option>
                ))}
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
              {activeReport === "pf"
                ? "PF Contribution"
                : activeReport === "esi"
                ? "ESI Contribution"
                : "Statutory Summary"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {period} • {filteredData.length} records
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                {activeReport === "pf" && (
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Basic Salary</th>
                    <th className="px-5 py-3">Employee PF</th>
                    <th className="px-5 py-3">Employer PF</th>
                    <th className="px-5 py-3">Total PF</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                )}

                {activeReport === "esi" && (
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Basic Salary</th>
                    <th className="px-5 py-3">Employee ESI</th>
                    <th className="px-5 py-3">Employer ESI</th>
                    <th className="px-5 py-3">Total ESI</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                )}

                {activeReport === "summary" && (
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Basic Salary</th>
                    <th className="px-5 py-3">Total PF</th>
                    <th className="px-5 py-3">Total ESI</th>
                    <th className="px-5 py-3">Contribution</th>
                    <th className="px-5 py-3">Status</th>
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
                      {formatCurrency(item.basicSalary)}
                    </td>

                    {activeReport === "pf" && (
                      <>
                        <td className="px-5 py-4">
                          {formatCurrency(item.pfEmployee)}
                        </td>

                        <td className="px-5 py-4">
                          {formatCurrency(item.pfEmployer)}
                        </td>

                        <td className="px-5 py-4 font-semibold">
                          {formatCurrency(item.pfTotal)}
                        </td>
                      </>
                    )}

                    {activeReport === "esi" && (
                      <>
                        <td className="px-5 py-4">
                          {formatCurrency(item.esiEmployee)}
                        </td>

                        <td className="px-5 py-4">
                          {formatCurrency(item.esiEmployer)}
                        </td>

                        <td className="px-5 py-4 font-semibold">
                          {formatCurrency(item.esiTotal)}
                        </td>
                      </>
                    )}

                    {activeReport === "summary" && (
                      <>
                        <td className="px-5 py-4">
                          {formatCurrency(item.pfTotal)}
                        </td>

                        <td className="px-5 py-4">
                          {formatCurrency(item.esiTotal)}
                        </td>

                        <td className="px-5 py-4 font-semibold">
                          {formatCurrency(
                            item.pfTotal + item.esiTotal
                          )}
                        </td>
                      </>
                    )}

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredData.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                No statutory records found.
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
                PF & ESI Reports
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                Use these reports to monitor employee and employer
                statutory contributions and prepare compliance
                summaries.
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

          <p className="text-xl font-semibold text-[#111111]">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        status === "Submitted"
          ? "bg-green-50 text-green-700"
          : "bg-yellow-50 text-yellow-700"
      }`}
    >
      {status}
    </span>
  );
}

export default StatutoryReports;

