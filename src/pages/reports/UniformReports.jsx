import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Search,
  Package,
  PackageCheck,
  RotateCcw,
  FileText,
  Boxes,
  AlertTriangle,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { UniformCharts } from "./ReportCharts";

function UniformReports() {
  const navigate = useNavigate();

  const [activeReport, setActiveReport] = useState("stock");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const uniformData = [
    {
      id: 1,
      itemCode: "UNI001",
      itemName: "Security Shirt",
      category: "Shirt",
      size: "L",
      quantity: 120,
      issued: 80,
      returned: 15,
      recovered: 10,
      stock: 40,
      employeeId: "EMP001",
      employee: "Arun Kumar",
      branch: "Kochi",
      issueDate: "2026-08-01",
      returnDate: "2026-08-25",
      status: "Available",
    },
    {
      id: 2,
      itemCode: "UNI002",
      itemName: "Security Pant",
      category: "Pant",
      size: "L",
      quantity: 100,
      issued: 70,
      returned: 12,
      recovered: 8,
      stock: 30,
      employeeId: "EMP002",
      employee: "Rahul Das",
      branch: "Kochi",
      issueDate: "2026-08-02",
      returnDate: "2026-08-26",
      status: "Available",
    },
    {
      id: 3,
      itemCode: "UNI003",
      itemName: "Security Cap",
      category: "Accessories",
      size: "Free",
      quantity: 80,
      issued: 68,
      returned: 5,
      recovered: 3,
      stock: 12,
      employeeId: "EMP003",
      employee: "Vishnu Raj",
      branch: "Thrissur",
      issueDate: "2026-08-03",
      returnDate: "2026-08-24",
      status: "Low Stock",
    },
    {
      id: 4,
      itemCode: "UNI004",
      itemName: "Security Belt",
      category: "Accessories",
      size: "Free",
      quantity: 60,
      issued: 40,
      returned: 7,
      recovered: 5,
      stock: 20,
      employeeId: "EMP004",
      employee: "Suresh Babu",
      branch: "Malappuram",
      issueDate: "2026-08-04",
      returnDate: "2026-08-27",
      status: "Available",
    },
    {
      id: 5,
      itemCode: "UNI005",
      itemName: "Security Shoes",
      category: "Shoes",
      size: "9",
      quantity: 50,
      issued: 46,
      returned: 3,
      recovered: 2,
      stock: 4,
      employeeId: "EMP005",
      employee: "Muhammed Shafi",
      branch: "Calicut",
      issueDate: "2026-08-05",
      returnDate: "2026-08-28",
      status: "Low Stock",
    },
    {
      id: 6,
      itemCode: "UNI006",
      itemName: "Security Shirt",
      category: "Shirt",
      size: "M",
      quantity: 90,
      issued: 60,
      returned: 10,
      recovered: 7,
      stock: 30,
      employeeId: "EMP006",
      employee: "Nikhil P",
      branch: "Ernakulam",
      issueDate: "2026-08-06",
      returnDate: "2026-08-29",
      status: "Available",
    },
  ];

  const reportTypes = [
    {
      key: "stock",
      title: "Stock Report",
      description:
        "View current uniform stock and availability.",
      count: "1 Report",
      icon: Boxes,
    },
    {
      key: "issue",
      title: "Issue Report",
      description:
        "View uniforms issued to employees.",
      count: "1 Report",
      icon: PackageCheck,
    },
    {
      key: "return",
      title: "Return Report",
      description:
        "View uniforms returned by employees.",
      count: "1 Report",
      icon: RotateCcw,
    },
    {
      key: "recovery",
      title: "Recovery Report",
      description:
        "View uniform recovery and returned items.",
      count: "1 Report",
      icon: Package,
    },
  ];

  const categories = [
    "All",
    ...new Set(uniformData.map((item) => item.category)),
  ];

  const statuses = [
    "All",
    ...new Set(uniformData.map((item) => item.status)),
  ];

  const filteredData = useMemo(() => {
    return uniformData.filter((item) => {
      const matchesSearch =
        item.itemCode.toLowerCase().includes(search.toLowerCase()) ||
        item.itemName.toLowerCase().includes(search.toLowerCase()) ||
        item.employee.toLowerCase().includes(search.toLowerCase()) ||
        item.employeeId.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        item.category === category;

      const matchesStatus =
        status === "All" ||
        item.status === status;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [search, category, status]);

  const totalItems = filteredData.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalStock = filteredData.reduce(
    (sum, item) => sum + item.stock,
    0
  );

  const totalIssued = filteredData.reduce(
    (sum, item) => sum + item.issued,
    0
  );

  const totalReturned = filteredData.reduce(
    (sum, item) => sum + item.returned,
    0
  );

  const totalRecovered = filteredData.reduce(
    (sum, item) => sum + item.recovered,
    0
  );

  const exportCsv = () => {
    let headers = [];
    let rows = [];

    if (activeReport === "stock") {
      headers = [
        "Item Code",
        "Item Name",
        "Category",
        "Size",
        "Total Quantity",
        "Current Stock",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.itemCode,
        item.itemName,
        item.category,
        item.size,
        item.quantity,
        item.stock,
        item.status,
      ]);
    }

    if (activeReport === "issue") {
      headers = [
        "Employee ID",
        "Employee",
        "Item",
        "Category",
        "Size",
        "Branch",
        "Issue Date",
        "Quantity Issued",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.employee,
        item.itemName,
        item.category,
        item.size,
        item.branch,
        item.issueDate,
        item.issued,
      ]);
    }

    if (activeReport === "return") {
      headers = [
        "Employee ID",
        "Employee",
        "Item",
        "Branch",
        "Return Date",
        "Quantity Returned",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.employee,
        item.itemName,
        item.branch,
        item.returnDate,
        item.returned,
        item.status,
      ]);
    }

    if (activeReport === "recovery") {
      headers = [
        "Employee ID",
        "Employee",
        "Item",
        "Branch",
        "Quantity Returned",
        "Quantity Recovered",
        "Status",
      ];

      rows = filteredData.map((item) => [
        item.employeeId,
        item.employee,
        item.itemName,
        item.branch,
        item.returned,
        item.recovered,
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
    link.download = `${activeReport}-uniform-report.csv`;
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
                <Package
                  size={22}
                  className="text-[#C51F32]"
                />

                <span className="text-sm font-medium text-[#C51F32]">
                  Uniform & Stock Management
                </span>
              </div>

              <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                Uniform Reports
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Track stock, uniform issues, returns, and recovery records.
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
            icon={Boxes}
            title="Total Items"
            value={totalItems}
          />

          <SummaryCard
            icon={Package}
            title="Current Stock"
            value={totalStock}
          />

          <SummaryCard
            icon={PackageCheck}
            title="Issued"
            value={totalIssued}
          />

          <SummaryCard
            icon={RotateCcw}
            title="Returned"
            value={totalReturned}
          />
        </div>
        <UniformCharts data={filteredData} />

        {/* REPORT CATEGORIES */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#111111]">
            Report Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a uniform report to view detailed information.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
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
                  placeholder="Search item, employee or item code..."
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#C51F32]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32]"
              >
                {statuses.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 p-5">
            <h2 className="text-lg font-semibold text-[#111111]">
              {activeReport === "stock"
                ? "Stock Report"
                : activeReport === "issue"
                ? "Issue Report"
                : activeReport === "return"
                ? "Return Report"
                : "Recovery Report"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredData.length} records found
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                {activeReport === "stock" && (
                  <tr>
                    <th className="px-5 py-3">Item</th>
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Size</th>
                    <th className="px-5 py-3">Total</th>
                    <th className="px-5 py-3">Stock</th>
                    <th className="px-5 py-3">Issued</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                )}

                {activeReport === "issue" && (
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Item</th>
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Size</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Issue Date</th>
                    <th className="px-5 py-3">Quantity</th>
                  </tr>
                )}

                {activeReport === "return" && (
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Item</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Return Date</th>
                    <th className="px-5 py-3">Returned</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                )}

                {activeReport === "recovery" && (
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Item</th>
                    <th className="px-5 py-3">Branch</th>
                    <th className="px-5 py-3">Returned</th>
                    <th className="px-5 py-3">Recovered</th>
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
                    {activeReport === "stock" && (
                      <>
                        <td className="px-5 py-4">
                          <div className="font-medium text-gray-900">
                            {item.itemName}
                          </div>

                          <div className="text-xs text-gray-500">
                            {item.itemCode}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          {item.category}
                        </td>

                        <td className="px-5 py-4">
                          {item.size}
                        </td>

                        <td className="px-5 py-4">
                          {item.quantity}
                        </td>

                        <td className="px-5 py-4 font-semibold">
                          {item.stock}
                        </td>

                        <td className="px-5 py-4">
                          {item.issued}
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge
                            status={item.status}
                          />
                        </td>
                      </>
                    )}

                    {activeReport === "issue" && (
                      <>
                        <td className="px-5 py-4">
                          <div className="font-medium text-gray-900">
                            {item.employee}
                          </div>

                          <div className="text-xs text-gray-500">
                            {item.employeeId}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          {item.itemName}
                        </td>

                        <td className="px-5 py-4">
                          {item.category}
                        </td>

                        <td className="px-5 py-4">
                          {item.size}
                        </td>

                        <td className="px-5 py-4">
                          {item.branch}
                        </td>

                        <td className="px-5 py-4">
                          {item.issueDate}
                        </td>

                        <td className="px-5 py-4 font-semibold">
                          {item.issued}
                        </td>
                      </>
                    )}

                    {activeReport === "return" && (
                      <>
                        <td className="px-5 py-4">
                          <div className="font-medium text-gray-900">
                            {item.employee}
                          </div>

                          <div className="text-xs text-gray-500">
                            {item.employeeId}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          {item.itemName}
                        </td>

                        <td className="px-5 py-4">
                          {item.branch}
                        </td>

                        <td className="px-5 py-4">
                          {item.returnDate}
                        </td>

                        <td className="px-5 py-4 font-semibold">
                          {item.returned}
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge
                            status={item.status}
                          />
                        </td>
                      </>
                    )}

                    {activeReport === "recovery" && (
                      <>
                        <td className="px-5 py-4">
                          <div className="font-medium text-gray-900">
                            {item.employee}
                          </div>

                          <div className="text-xs text-gray-500">
                            {item.employeeId}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          {item.itemName}
                        </td>

                        <td className="px-5 py-4">
                          {item.branch}
                        </td>

                        <td className="px-5 py-4">
                          {item.returned}
                        </td>

                        <td className="px-5 py-4 font-semibold">
                          {item.recovered}
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge
                            status={item.status}
                          />
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredData.length === 0 && (
              <div className="p-10 text-center text-sm text-gray-500">
                No uniform records found.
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
                Uniform Reports
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                Use these reports to monitor uniform stock,
                employee issues, returns, and recovered items.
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
  const isAvailable = status === "Available";

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        isAvailable
          ? "bg-green-50 text-green-700"
          : "bg-yellow-50 text-yellow-700"
      }`}
    >
      {status}
    </span>
  );
}

export default UniformReports;

