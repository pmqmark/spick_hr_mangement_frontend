import React, { useMemo, useState } from "react";
import {
  Search,
  History,
  Users,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Filter,
  Eye,
} from "lucide-react";
import DashboardLayout from "../layout/DashboardLayout";
import PageHeader from "../layout/PageHeader";

function ClientHistory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  const deployments = [
    {
      id: "DEP-001",
      employeeId: "EMP-001",
      employee: "Arun Kumar",
      designation: "Security Guard",
      location: "Chennai Central",
      startDate: "01 Aug 2026",
      endDate: "-",
      status: "Active",
    },
    {
      id: "DEP-002",
      employeeId: "EMP-002",
      employee: "Suresh Raj",
      designation: "Security Guard",
      location: "Chennai Central",
      startDate: "05 Aug 2026",
      endDate: "-",
      status: "Active",
    },
    {
      id: "DEP-003",
      employeeId: "EMP-003",
      employee: "Vijay Kumar",
      designation: "Supervisor",
      location: "OMR Site",
      startDate: "10 Jul 2026",
      endDate: "-",
      status: "Active",
    },
    {
      id: "DEP-004",
      employeeId: "EMP-004",
      employee: "Ramesh Babu",
      designation: "Security Guard",
      location: "OMR Site",
      startDate: "01 Jan 2026",
      endDate: "31 Jul 2026",
      status: "Completed",
    },
    {
      id: "DEP-005",
      employeeId: "EMP-005",
      employee: "Praveen Kumar",
      designation: "Security Guard",
      location: "Guindy Office",
      startDate: "15 Mar 2026",
      endDate: "31 Jul 2026",
      status: "Completed",
    },
    {
      id: "DEP-006",
      employeeId: "EMP-006",
      employee: "Manoj S",
      designation: "Security Guard",
      location: "Guindy Office",
      startDate: "01 May 2026",
      endDate: "20 Aug 2026",
      status: "Completed",
    },
  ];

  const locations = [
    ...new Set(deployments.map((deployment) => deployment.location)),
  ];

  const activeCount = deployments.filter(
    (deployment) => deployment.status === "Active"
  ).length;

  const completedCount = deployments.filter(
    (deployment) => deployment.status === "Completed"
  ).length;

  const totalEmployees = new Set(
    deployments.map((deployment) => deployment.employeeId)
  ).size;

  const filteredDeployments = useMemo(() => {
    return deployments.filter((deployment) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        deployment.employee.toLowerCase().includes(search) ||
        deployment.employeeId.toLowerCase().includes(search) ||
        deployment.id.toLowerCase().includes(search) ||
        deployment.designation.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || deployment.status === statusFilter;

      const matchesLocation =
        locationFilter === "All" ||
        deployment.location === locationFilter;

      return matchesSearch && matchesStatus && matchesLocation;
    });
  }, [searchTerm, statusFilter, locationFilter]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-600";

      case "Completed":
        return "bg-gray-100 text-gray-600";

      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <PageHeader
          title="Deployment History"
          description="View previous and current employee deployment records."
        />

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Total Deployments */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Deployments</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {deployments.length}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Deployment records
                </p>
              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <History size={20} />
              </div>
            </div>
          </div>

          {/* Active */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Deployments</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {activeCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Currently deployed
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <CheckCircle2 size={20} />
              </div>
            </div>
          </div>

          {/* Completed */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Completed</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {completedCount}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Previous deployments
                </p>
              </div>

              <div className="rounded-lg bg-gray-100 p-3 text-gray-600">
                <Clock3 size={20} />
              </div>
            </div>
          </div>

          {/* Employees */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">Employees</p>

                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {totalEmployees}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Employees in history
                </p>
              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <Users size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search employee, ID or deployment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              />
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <Filter size={17} className="text-gray-400" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-[#C51F32]"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Location */}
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
        </div>

        {/* Deployment History */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-[#111111]">
              Deployment Records
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Previous and current manpower deployments.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/70">
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Deployment
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Employee
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Location
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Start Date
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    End Date
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Status
                  </th>

                  <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredDeployments.map((deployment) => (
                  <tr
                    key={deployment.id}
                    className="transition hover:bg-gray-50/70"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-[#111111]">
                        {deployment.id}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {deployment.designation}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-[#111111]">
                        {deployment.employee}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {deployment.employeeId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={15} className="text-gray-400" />
                        {deployment.location}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CalendarDays size={15} className="text-gray-400" />
                        {deployment.startDate}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {deployment.endDate}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                          deployment.status
                        )}`}
                      >
                        {deployment.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-[#C51F32]/30 hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-gray-100 md:hidden">
            {filteredDeployments.map((deployment) => (
              <div key={deployment.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#111111]">
                      {deployment.employee}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {deployment.id} • {deployment.employeeId}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                      deployment.status
                    )}`}
                  >
                    {deployment.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-sm text-gray-600">
                    <span className="text-gray-400">Designation:</span>{" "}
                    {deployment.designation}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={15} className="text-gray-400" />
                    {deployment.location}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-gray-600">
                    <CalendarDays size={15} className="text-gray-400" />
                    {deployment.startDate} → {deployment.endDate}
                  </p>
                </div>

                <button
                  type="button"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:border-[#C51F32]/30 hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                >
                  <Eye size={16} />
                  View Deployment
                </button>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredDeployments.length === 0 && (
            <div className="px-5 py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <History size={22} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-[#111111]">
                No deployment records found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filter criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ClientHistory;
