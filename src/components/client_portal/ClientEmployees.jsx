import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  MapPin,
  Eye,
  Filter,
} from "lucide-react";
import DashboardLayout from "../layout/DashboardLayout";

function ClientEmployees() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  // Mock deployed employees
  // Replace with API data when backend is available.
  const employees = [
    {
      id: "EMP-001",
      name: "Arun Kumar",
      designation: "Security Guard",
      location: "Chennai Central",
      shift: "Morning",
      status: "Active",
      deploymentDate: "01 Aug 2026",
      phone: "+91 98765 43210",
    },
    {
      id: "EMP-002",
      name: "Suresh Raj",
      designation: "Security Guard",
      location: "Chennai Central",
      shift: "Morning",
      status: "Active",
      deploymentDate: "05 Aug 2026",
      phone: "+91 98765 43211",
    },
    {
      id: "EMP-003",
      name: "Vijay Kumar",
      designation: "Supervisor",
      location: "OMR Site",
      shift: "General",
      status: "Active",
      deploymentDate: "10 Jul 2026",
      phone: "+91 98765 43212",
    },
    {
      id: "EMP-004",
      name: "Ramesh Babu",
      designation: "Security Guard",
      location: "OMR Site",
      shift: "Night",
      status: "On Leave",
      deploymentDate: "15 Jun 2026",
      phone: "+91 98765 43213",
    },
    {
      id: "EMP-005",
      name: "Praveen Kumar",
      designation: "Security Guard",
      location: "Guindy Office",
      shift: "Morning",
      status: "Active",
      deploymentDate: "20 Aug 2026",
      phone: "+91 98765 43214",
    },
    {
      id: "EMP-006",
      name: "Manoj S",
      designation: "Security Guard",
      location: "Guindy Office",
      shift: "Evening",
      status: "Inactive",
      deploymentDate: "12 May 2026",
      phone: "+91 98765 43215",
    },
  ];

  const locations = [...new Set(employees.map((employee) => employee.location))];

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.designation.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || employee.status === statusFilter;

      const matchesLocation =
        locationFilter === "All" || employee.location === locationFilter;

      return matchesSearch && matchesStatus && matchesLocation;
    });
  }, [searchTerm, statusFilter, locationFilter]);

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const onLeaveEmployees = employees.filter(
    (employee) => employee.status === "On Leave"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-600";
      case "On Leave":
        return "bg-yellow-50 text-yellow-600";
      case "Inactive":
        return "bg-gray-100 text-gray-500";
      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-[#111111]">
            Deployed Employees
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View employees currently deployed at your locations.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Deployed</p>
                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {employees.length}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Employees deployed
                </p>
              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <Users size={20} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active</p>
                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {activeEmployees}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Currently working
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <UserCheck size={20} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">On Leave</p>
                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {onLeaveEmployees}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Temporarily unavailable
                </p>
              </div>

              <div className="rounded-lg bg-yellow-50 p-3 text-yellow-600">
                <UserX size={20} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Inactive</p>
                <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                  {inactiveEmployees}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  No longer active
                </p>
              </div>

              <div className="rounded-lg bg-gray-100 p-3 text-gray-500">
                <UserX size={20} />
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
                placeholder="Search by employee name, ID or designation..."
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
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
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

        {/* Employee Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-[#111111]">
                  Deployed Employees
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {filteredEmployees.length} employee
                  {filteredEmployees.length !== 1 ? "s" : ""} found
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/70">
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Employee
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Designation
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Location
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                    Shift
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
                {filteredEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="transition hover:bg-gray-50/70"
                  >
                    <td className="px-5 py-4">
                      <div>
                        <p className="text-sm font-medium text-[#111111]">
                          {employee.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {employee.id}
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {employee.designation}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={15} className="text-gray-400" />
                        {employee.location}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {employee.shift}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                          employee.status
                        )}`}
                      >
                        {employee.status}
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
            {filteredEmployees.map((employee) => (
              <div key={employee.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#111111]">
                      {employee.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {employee.id}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                      employee.status
                    )}`}
                  >
                    {employee.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-sm text-gray-600">
                    <span className="text-gray-400">Designation:</span>{" "}
                    {employee.designation}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={15} className="text-gray-400" />
                    {employee.location}
                  </p>

                  <p className="text-sm text-gray-600">
                    <span className="text-gray-400">Shift:</span>{" "}
                    {employee.shift}
                  </p>
                </div>

                <button
                  type="button"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-[#C51F32]/30 hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                >
                  <Eye size={16} />
                  View Employee
                </button>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredEmployees.length === 0 && (
            <div className="px-5 py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <Users size={22} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-[#111111]">
                No employees found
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

export default ClientEmployees;
