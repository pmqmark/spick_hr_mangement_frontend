import React from "react";
import {
  Users,
  UserCheck,
  ClipboardCheck,
  CheckCircle2,
  FileText,
  History,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";

function ClientPortal() {
  const stats = [
    {
      title: "Deployed Employees",
      value: "48",
      icon: Users,
      description: "Currently deployed",
    },
    {
      title: "Present Today",
      value: "42",
      icon: UserCheck,
      description: "Attendance marked",
    },
    {
      title: "Pending Verification",
      value: "6",
      icon: ClipboardCheck,
      description: "Attendance to verify",
    },
    {
      title: "Pending Approval",
      value: "4",
      icon: CheckCircle2,
      description: "Awaiting approval",
    },
  ];

  const quickActions = [
    {
      title: "Deployed Employees",
      description: "View employees currently deployed at your locations.",
      icon: Users,
      path: "/client/employees",
    },
    {
      title: "Attendance Verification",
      description: "Review and verify employee attendance.",
      icon: ClipboardCheck,
      path: "/client/attendance",
    },
    {
      title: "Attendance Approval",
      description: "Approve verified attendance records.",
      icon: CheckCircle2,
      path: "/client/approval",
    },
    {
      title: "Attendance Reports",
      description: "View and download attendance reports.",
      icon: FileText,
      path: "/client/reports",
    },
    {
      title: "Deployment History",
      description: "View previous employee deployments.",
      icon: History,
      path: "/client/history",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-[#111111]">
            Client Portal
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor deployed manpower and manage attendance.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.title}</p>

                    <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                      {stat.value}
                    </h2>

                    <p className="mt-1 text-xs text-gray-400">
                      {stat.description}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                    <Icon size={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-[#111111]">
            Client Services
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.path}
                  className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-[#C51F32]/30 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                      <Icon size={21} />
                    </div>

                    <ArrowRight
                      size={18}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#C51F32]"
                    />
                  </div>

                  <h3 className="mt-4 font-semibold text-[#111111]">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    {action.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <div>
              <h2 className="font-semibold text-[#111111]">
                Recent Attendance Activity
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Latest attendance updates
              </p>
            </div>

            <Link
              to="/client/attendance"
              className="text-sm font-medium text-[#C51F32] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="divide-y divide-gray-100">
            {[
              {
                name: "Employee 001",
                status: "Present",
                time: "09:02 AM",
              },
              {
                name: "Employee 002",
                status: "Present",
                time: "09:08 AM",
              },
              {
                name: "Employee 003",
                status: "Pending Verification",
                time: "09:15 AM",
              },
              {
                name: "Employee 004",
                status: "Present",
                time: "09:21 AM",
              },
            ].map((employee) => (
              <div
                key={employee.name}
                className="flex items-center justify-between px-5 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-[#111111]">
                    {employee.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Attendance marked at {employee.time}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    employee.status === "Present"
                      ? "bg-green-50 text-green-600"
                      : "bg-yellow-50 text-yellow-600"
                  }`}
                >
                  {employee.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ClientPortal;