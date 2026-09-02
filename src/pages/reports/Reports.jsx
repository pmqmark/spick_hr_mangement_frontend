import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  CalendarCheck,
  MapPinned,
  WalletCards,
  Landmark,
  UserRound,
  Package,
  FileText,
  ArrowRight,
  BarChart3,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

function Reports() {
  const navigate = useNavigate();

  const reportCategories = [
    {
      title: "Employee Reports",
      description:
        "View employee master, joining, and withdrawal reports.",
      count: "3 Reports",
      icon: Users,
      path: "/reports/employees",
    },
    {
      title: "Attendance Reports",
      description:
        "Analyze daily, monthly, late attendance, and overtime records.",
      count: "4 Reports",
      icon: CalendarCheck,
      path: "/reports/attendance",
    },
    {
      title: "Deployment Reports",
      description:
        "View branch-wise, venue-wise, and supervisor-wise deployment.",
      count: "3 Reports",
      icon: MapPinned,
      path: "/reports/deployment",
    },
    {
      title: "Payroll Reports",
      description:
        "Generate salary, payslip, overtime, and deduction reports.",
      count: "4 Reports",
      icon: WalletCards,
      path: "/reports/payroll",
    },
    {
      title: "PF & ESI Reports",
      description:
        "View PF contributions, ESI contributions, and statutory summaries.",
      count: "3 Reports",
      icon: Landmark,
      path: "/reports/statutory",
    },
    {
      title: "Client Reports",
      description:
        "View client-wise attendance, deployment, and approval reports.",
      count: "3 Reports",
      icon: UserRound,
      path: "/reports/client",
    },
    {
      title: "Uniform Reports",
      description:
        "Track stock, uniform issues, returns, and recovery records.",
      count: "4 Reports",
      icon: Package,
      path: "/reports/uniform",
    },
  ];

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        {/* =========================
            PAGE HEADER
        ========================= */}
        <div className="mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <BarChart3 size={22} className="text-[#C51F32]" />

                <span className="text-sm font-medium text-[#C51F32]">
                  Reports & Analytics
                </span>
              </div>

              <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                Reports
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Generate, view and manage reports across the HR management
                system.
              </p>
            </div>
          </div>
        </div>

        {/* =========================
            QUICK SUMMARY
        ========================= */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3]">
                <FileText size={21} className="text-[#C51F32]" />
              </div>

              <div>
                <p className="text-sm text-gray-500">Report Categories</p>

                <p className="text-2xl font-semibold text-[#111111]">
                  7
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3]">
                <BarChart3 size={21} className="text-[#C51F32]" />
              </div>

              <div>
                <p className="text-sm text-gray-500">Available Reports</p>

                <p className="text-2xl font-semibold text-[#111111]">
                  24
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3]">
                <FileText size={21} className="text-[#C51F32]" />
              </div>

              <div>
                <p className="text-sm text-gray-500">Export Formats</p>

                <p className="text-2xl font-semibold text-[#111111]">
                  PDF / Excel
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            REPORT CATEGORIES
        ========================= */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#111111]">
            Report Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a category to view the available reports.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reportCategories.map((report) => {
            const Icon = report.icon;

            return (
              <div
                key={report.title}
                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#E8A0A8] hover:shadow-md"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FDF1F3]">
                    <Icon size={23} className="text-[#C51F32]" />
                  </div>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {report.count}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-5">
                  <h3 className="text-lg font-semibold text-[#111111]">
                    {report.title}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-500">
                    {report.description}
                  </p>
                </div>

                {/* Action */}
                <button
                  type="button"
                  onClick={() => navigate(report.path)}
                  className="mt-5 flex w-full items-center justify-between rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-[#C51F32] transition hover:border-[#C51F32] hover:bg-[#FDF1F3]"
                >
                  <span>View Reports</span>

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* =========================
            INFORMATION
        ========================= */}
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDF1F3]">
              <FileText size={19} className="text-[#C51F32]" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#111111]">
                Reports & Analytics
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                Use the report categories above to generate operational
                reports for employees, attendance, deployment, payroll,
                statutory compliance, clients, and uniform management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Reports;