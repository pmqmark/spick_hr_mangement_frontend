import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Download,
  FileText,
  MapPin,
  Building2,
  UserCheck,
  Search,
  Users,
  BriefcaseBusiness,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { DeploymentCharts } from "./ReportCharts";

const DeploymentReports = () => {
  const navigate = useNavigate();

  const [reportType, setReportType] = useState("venue");
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // --------------------------------------------------
  // Venue-wise Deployment Data
  // --------------------------------------------------
  const venueData = [
    {
      id: "DEP001",
      venue: "Lulu Mall",
      client: "Lulu Group",
      branch: "Kochi",
      supervisor: "Rahul Raj",
      employees: 18,
      requiredEmployees: 20,
      deploymentDate: "2026-09-01",
      status: "Active",
    },
    {
      id: "DEP002",
      venue: "Infopark",
      client: "Infopark Pvt Ltd",
      branch: "Kochi",
      supervisor: "Nikhil P",
      employees: 25,
      requiredEmployees: 25,
      deploymentDate: "2026-09-01",
      status: "Active",
    },
    {
      id: "DEP003",
      venue: "HiLITE Mall",
      client: "HiLITE Group",
      branch: "Kozhikode",
      supervisor: "Fahad M",
      employees: 15,
      requiredEmployees: 18,
      deploymentDate: "2026-08-28",
      status: "Active",
    },
    {
      id: "DEP004",
      venue: "Sobha City Mall",
      client: "Sobha Developers",
      branch: "Thrissur",
      supervisor: "Akhil Raj",
      employees: 12,
      requiredEmployees: 12,
      deploymentDate: "2026-08-25",
      status: "Active",
    },
    {
      id: "DEP005",
      venue: "MG Road Office",
      client: "ABC Corporation",
      branch: "Ernakulam",
      supervisor: "Rahul Raj",
      employees: 10,
      requiredEmployees: 10,
      deploymentDate: "2026-08-20",
      status: "Inactive",
    },
  ];

  // --------------------------------------------------
  // Branch-wise Deployment Data
  // --------------------------------------------------
  const branchData = [
    {
      id: "BR001",
      branch: "Kochi",
      manager: "Thomas Mathew",
      totalVenues: 12,
      totalEmployees: 185,
      activeEmployees: 178,
      vacantPositions: 7,
      deploymentDate: "2026-09-01",
      status: "Active",
    },
    {
      id: "BR002",
      branch: "Ernakulam",
      manager: "Suresh Kumar",
      totalVenues: 8,
      totalEmployees: 120,
      activeEmployees: 116,
      vacantPositions: 4,
      deploymentDate: "2026-09-01",
      status: "Active",
    },
    {
      id: "BR003",
      branch: "Kozhikode",
      manager: "Ramesh P",
      totalVenues: 7,
      totalEmployees: 95,
      activeEmployees: 90,
      vacantPositions: 5,
      deploymentDate: "2026-08-28",
      status: "Active",
    },
    {
      id: "BR004",
      branch: "Thrissur",
      manager: "Jithin K",
      totalVenues: 6,
      totalEmployees: 78,
      activeEmployees: 75,
      vacantPositions: 3,
      deploymentDate: "2026-08-25",
      status: "Active",
    },
  ];

  // --------------------------------------------------
  // Supervisor-wise Deployment Data
  // --------------------------------------------------
  const supervisorData = [
    {
      id: "SUP001",
      supervisor: "Rahul Raj",
      branch: "Kochi",
      venues: 5,
      employees: 82,
      presentToday: 77,
      absentToday: 5,
      deploymentDate: "2026-09-01",
      status: "Active",
    },
    {
      id: "SUP002",
      supervisor: "Nikhil P",
      branch: "Kochi",
      venues: 4,
      employees: 65,
      presentToday: 63,
      absentToday: 2,
      deploymentDate: "2026-09-01",
      status: "Active",
    },
    {
      id: "SUP003",
      supervisor: "Fahad M",
      branch: "Kozhikode",
      venues: 4,
      employees: 58,
      presentToday: 54,
      absentToday: 4,
      deploymentDate: "2026-08-28",
      status: "Active",
    },
    {
      id: "SUP004",
      supervisor: "Akhil Raj",
      branch: "Thrissur",
      venues: 3,
      employees: 42,
      presentToday: 40,
      absentToday: 2,
      deploymentDate: "2026-08-25",
      status: "Active",
    },
    {
      id: "SUP005",
      supervisor: "Manoj K",
      branch: "Ernakulam",
      venues: 2,
      employees: 35,
      presentToday: 33,
      absentToday: 2,
      deploymentDate: "2026-08-20",
      status: "Inactive",
    },
  ];

  // --------------------------------------------------
  // Report Configuration
  // --------------------------------------------------
  const reportTypes = [
    {
      key: "venue",
      title: "Venue-wise Deployment",
      description: "View employee deployment details grouped by venue.",
      count: `${venueData.length} Records`,
      icon: MapPin,
    },
    {
      key: "branch",
      title: "Branch-wise Deployment",
      description: "View deployment summary and workforce details by branch.",
      count: `${branchData.length} Records`,
      icon: Building2,
    },
    {
      key: "supervisor",
      title: "Supervisor-wise Deployment",
      description: "View employees and venues assigned to supervisors.",
      count: `${supervisorData.length} Records`,
      icon: UserCheck,
    },
  ];

  const reportConfig = {
    venue: {
      title: "Venue-wise Deployment Report",
      description: "Employee deployment details grouped by venue.",
      icon: MapPin,
    },
    branch: {
      title: "Branch-wise Deployment Report",
      description: "Deployment summary for each branch.",
      icon: Building2,
    },
    supervisor: {
      title: "Supervisor-wise Deployment Report",
      description: "Employees and venues assigned to supervisors.",
      icon: UserCheck,
    },
  };

  const currentReport = reportConfig[reportType];
  const ReportIcon = currentReport.icon;

  // --------------------------------------------------
  // Branches
  // --------------------------------------------------
  const branches = [
    "All",
    ...new Set(
      [...venueData, ...branchData, ...supervisorData].map(
        (item) => item.branch
      )
    ),
  ];

  // --------------------------------------------------
  // Filter Data
  // --------------------------------------------------
  const filteredData = useMemo(() => {
    let data = [];

    if (reportType === "venue") {
      data = venueData;
    } else if (reportType === "branch") {
      data = branchData;
    } else {
      data = supervisorData;
    }

    return data.filter((item) => {
      const search = searchTerm.toLowerCase().trim();

      const searchableValues =
        reportType === "venue"
          ? [
              item.id,
              item.venue,
              item.client,
              item.supervisor,
              item.branch,
            ]
          : reportType === "branch"
          ? [item.id, item.branch, item.manager]
          : [item.id, item.supervisor, item.branch];

      const matchesSearch =
        !search ||
        searchableValues.some((value) =>
          String(value).toLowerCase().includes(search)
        );

      const matchesBranch =
        branchFilter === "All" || item.branch === branchFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      let matchesDate = true;

      if (item.deploymentDate) {
        if (fromDate && item.deploymentDate < fromDate) {
          matchesDate = false;
        }

        if (toDate && item.deploymentDate > toDate) {
          matchesDate = false;
        }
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

  // --------------------------------------------------
  // Summary Values
  // --------------------------------------------------
  const totalVenues = venueData.filter(
    (item) => item.status === "Active"
  ).length;

  const totalDeployedEmployees = venueData.reduce(
    (total, item) => total + item.employees,
    0
  );

  const totalBranches = branchData.filter(
    (item) => item.status === "Active"
  ).length;

  const totalSupervisors = supervisorData.filter(
    (item) => item.status === "Active"
  ).length;

  const totalVacancies = branchData.reduce(
    (total, item) => total + item.vacantPositions,
    0
  );

  // --------------------------------------------------
  // Clear Filters
  // --------------------------------------------------
  const clearFilters = () => {
    setSearchTerm("");
    setBranchFilter("All");
    setStatusFilter("All");
    setFromDate("");
    setToDate("");
  };

  // --------------------------------------------------
  // Export CSV
  // --------------------------------------------------
  const handleExport = () => {
    if (!filteredData.length) {
      alert("No data available to export.");
      return;
    }

    let headers = [];
    let rows = [];

    if (reportType === "venue") {
      headers = [
        "Deployment ID",
        "Venue",
        "Client",
        "Branch",
        "Supervisor",
        "Employees",
        "Required Employees",
        "Deployment Date",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.id,
        item.venue,
        item.client,
        item.branch,
        item.supervisor,
        item.employees,
        item.requiredEmployees,
        item.deploymentDate,
        item.status,
      ]);
    } else if (reportType === "branch") {
      headers = [
        "Branch ID",
        "Branch",
        "Branch Manager",
        "Total Venues",
        "Total Employees",
        "Active Employees",
        "Vacant Positions",
        "Deployment Date",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.id,
        item.branch,
        item.manager,
        item.totalVenues,
        item.totalEmployees,
        item.activeEmployees,
        item.vacantPositions,
        item.deploymentDate,
        item.status,
      ]);
    } else {
      headers = [
        "Supervisor ID",
        "Supervisor",
        "Branch",
        "Venues",
        "Employees",
        "Present Today",
        "Absent Today",
        "Deployment Date",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.id,
        item.supervisor,
        item.branch,
        item.venues,
        item.employees,
        item.presentToday,
        item.absentToday,
        item.deploymentDate,
        item.status,
      ]);
    }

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
    link.download = `${reportType}-deployment-report.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // --------------------------------------------------
  // Status Badge
  // --------------------------------------------------
  const StatusBadge = ({ status }) => (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        status === "Active"
          ? "bg-green-50 text-green-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );

  // --------------------------------------------------
  // Table Headers
  // --------------------------------------------------
  const getTableHeaders = () => {
    if (reportType === "venue") {
      return [
        "Deployment ID",
        "Venue / Client",
        "Branch",
        "Supervisor",
        "Employees",
        "Deployment Date",
        "Status",
      ];
    }

    if (reportType === "branch") {
      return [
        "Branch ID",
        "Branch / Manager",
        "Venues",
        "Employees",
        "Active",
        "Vacancies",
        "Deployment Date",
        "Status",
      ];
    }

    return [
      "Supervisor ID",
      "Supervisor",
      "Branch",
      "Venues",
      "Employees",
      "Present",
      "Absent",
      "Deployment Date",
      "Status",
    ];
  };

  // --------------------------------------------------
  // Render Table Row
  // --------------------------------------------------
  const renderTableRow = (item) => {
    if (reportType === "venue") {
      return (
        <>
          <td className="px-5 py-4">
            <span className="font-medium text-gray-900">
              {item.id}
            </span>
          </td>

          <td className="px-5 py-4">
            <p className="font-medium text-gray-900">
              {item.venue}
            </p>

            <p className="mt-0.5 text-xs text-gray-500">
              {item.client}
            </p>
          </td>

          <td className="px-5 py-4 text-sm text-gray-600">
            {item.branch}
          </td>

          <td className="px-5 py-4 text-sm text-gray-600">
            {item.supervisor}
          </td>

          <td className="px-5 py-4">
            <div className="flex items-center gap-2">
              <Users size={15} className="text-gray-400" />

              <span className="text-sm font-medium text-gray-900">
                {item.employees}
              </span>

              <span className="text-xs text-gray-400">
                / {item.requiredEmployees}
              </span>
            </div>
          </td>

          <td className="px-5 py-4 text-sm text-gray-600">
            {item.deploymentDate}
          </td>

          <td className="px-5 py-4">
            <StatusBadge status={item.status} />
          </td>
        </>
      );
    }

    if (reportType === "branch") {
      return (
        <>
          <td className="px-5 py-4">
            <span className="font-medium text-gray-900">
              {item.id}
            </span>
          </td>

          <td className="px-5 py-4">
            <p className="font-medium text-gray-900">
              {item.branch}
            </p>

            <p className="mt-0.5 text-xs text-gray-500">
              Manager: {item.manager}
            </p>
          </td>

          <td className="px-5 py-4 text-center text-sm text-gray-600">
            {item.totalVenues}
          </td>

          <td className="px-5 py-4 text-center text-sm text-gray-600">
            {item.totalEmployees}
          </td>

          <td className="px-5 py-4 text-center text-sm font-medium text-green-600">
            {item.activeEmployees}
          </td>

          <td className="px-5 py-4 text-center">
            <span className="font-semibold text-orange-600">
              {item.vacantPositions}
            </span>
          </td>

          <td className="px-5 py-4 text-sm text-gray-600">
            {item.deploymentDate}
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
          <span className="font-medium text-gray-900">
            {item.id}
          </span>
        </td>

        <td className="px-5 py-4">
          <p className="font-medium text-gray-900">
            {item.supervisor}
          </p>
        </td>

        <td className="px-5 py-4 text-sm text-gray-600">
          {item.branch}
        </td>

        <td className="px-5 py-4 text-center text-sm text-gray-600">
          {item.venues}
        </td>

        <td className="px-5 py-4 text-center text-sm text-gray-600">
          {item.employees}
        </td>

        <td className="px-5 py-4 text-center text-sm font-medium text-green-600">
          {item.presentToday}
        </td>

        <td className="px-5 py-4 text-center text-sm font-medium text-red-600">
          {item.absentToday}
        </td>

        <td className="px-5 py-4 text-sm text-gray-600">
          {item.deploymentDate}
        </td>

        <td className="px-5 py-4">
          <StatusBadge status={item.status} />
        </td>
      </>
    );
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

        {/* HEADER */}
        <div className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="mb-2 flex items-center gap-2">
                <BriefcaseBusiness
                  size={22}
                  className="text-[#C51F32]"
                />

                <span className="text-sm font-medium text-[#C51F32]">
                  Deployment Management
                </span>
              </div>

              <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                Deployment Reports
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Monitor employee deployment across branches, venues,
                and supervisors.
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
                Export Report
              </button>

            </div>
          </div>
        </div>

        {/* SUMMARY */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <SummaryCard
            icon={Users}
            title="Deployed Employees"
            value={totalDeployedEmployees}
          />

          <SummaryCard
            icon={MapPin}
            title="Active Venues"
            value={totalVenues}
          />

          <SummaryCard
            icon={Building2}
            title="Active Branches"
            value={totalBranches}
          />

          <SummaryCard
            icon={UserCheck}
            title="Active Supervisors"
            value={totalSupervisors}
          />

        </div>
<DeploymentCharts data={filteredData} />
        {/* REPORT CATEGORIES */}
        <div className="mb-4">

          <h2 className="text-lg font-semibold text-[#111111]">
            Report Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a deployment report to view detailed information.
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

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">

            {/* SEARCH */}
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
                  type="text"
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  placeholder={
                    reportType === "venue"
                      ? "Search venue, client, supervisor..."
                      : reportType === "branch"
                      ? "Search branch or manager..."
                      : "Search supervisor or branch..."
                  }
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
                value={branchFilter}
                onChange={(e) =>
                  setBranchFilter(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                {branches.map((item) => (
                  <option key={item} value={item}>
                    {item === "All" ? "All Branches" : item}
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
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

            </div>

            {/* FROM DATE */}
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

            {/* TO DATE */}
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

          </div>

          {(searchTerm ||
            branchFilter !== "All" ||
            statusFilter !== "All" ||
            fromDate ||
            toDate) && (
            <div className="mt-4 flex justify-end">

              <button
                onClick={clearFilters}
                className="text-sm font-medium text-[#C51F32] hover:underline"
              >
                Clear Filters
              </button>

            </div>
          )}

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

            <table className="w-full min-w-[1000px] text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">

                <tr>

                  {getTableHeaders().map((header) => (
                    <th
                      key={header}
                      className={`px-5 py-3 ${
                        [
                          "Venues",
                          "Employees",
                          "Active",
                          "Vacancies",
                          "Present",
                          "Absent",
                        ].includes(header)
                          ? "text-center"
                          : ""
                      }`}
                    >
                      {header}
                    </th>
                  ))}

                  <th className="px-5 py-3 text-right">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredData.map((item) => (
                  <tr
                    key={`${reportType}-${item.id}`}
                    className="hover:bg-gray-50"
                  >

                    {renderTableRow(item)}

                    <td className="px-5 py-4 text-right">

                      <button
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-[#C51F32]"
                        title="View Details"
                      >
                        <FileText size={17} />
                      </button>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

            {filteredData.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                No deployment records found.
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
                Deployment Reports
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                Use these reports to monitor employee deployment,
                branch operations, venue assignments, supervisor
                allocations, and vacant positions.
              </p>

            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};

// --------------------------------------------------
// Summary Card
// --------------------------------------------------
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

export default DeploymentReports;

