import { useMemo, useState } from "react";
import {
  Users,
  Wallet,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  Search,
  CalendarDays,
  ArrowRight,
  Eye,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../layout/PageHeader";
import Payslip from "./Payslip";

const initialPayroll = [
  {
    id: 1,
    employee: "Arun Kumar",
    code: "KOC-SEC-26-001",
    branch: "Kochi",
    workingDays: 26,
    workingHours: 208,
    overtime: 12,
    basicSalary: 18000,
    grossSalary: 26000,
    deductions: 2800,
    netSalary: 23200,
    status: "Processed",
  },
  {
    id: 2,
    employee: "Rahul Thomas",
    code: "KOC-SEC-26-002",
    branch: "Kochi",
    workingDays: 25,
    workingHours: 200,
    overtime: 8,
    basicSalary: 20000,
    grossSalary: 29000,
    deductions: 3200,
    netSalary: 25800,
    status: "Processed",
  },
  {
    id: 3,
    employee: "Vishnu Raj",
    code: "KOC-SEC-26-003",
    branch: "Ernakulam",
    workingDays: 24,
    workingHours: 192,
    overtime: 6,
    basicSalary: 17000,
    grossSalary: 24500,
    deductions: 2500,
    netSalary: 22000,
    status: "Pending",
  },
  {
    id: 4,
    employee: "Akhil Thomas",
    code: "KOC-SEC-26-004",
    branch: "Kochi",
    workingDays: 22,
    workingHours: 176,
    overtime: 0,
    basicSalary: 16000,
    grossSalary: 22000,
    deductions: 2100,
    netSalary: 19900,
    status: "Pending",
  },
  {
    id: 5,
    employee: "Nithin P",
    code: "KOC-SEC-26-005",
    branch: "Aluva",
    workingDays: 26,
    workingHours: 208,
    overtime: 15,
    basicSalary: 19000,
    grossSalary: 27500,
    deductions: 2900,
    netSalary: 24600,
    status: "Processed",
  },
  {
    id: 6,
    employee: "Sanjay Mohan",
    code: "KOC-SEC-26-006",
    branch: "Kochi",
    workingDays: 23,
    workingHours: 184,
    overtime: 4,
    basicSalary: 17500,
    grossSalary: 25000,
    deductions: 2600,
    netSalary: 22400,
    status: "Pending",
  },
];

const statusStyles = {
  Processed: "bg-green-50 text-green-700 border-green-200",
  Pending: "bg-orange-50 text-orange-700 border-orange-200",
};

function formatCurrency(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function PayrollDashboard() {
  const navigate = useNavigate();

  const [payrollData] = useState(initialPayroll);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const processedCount = payrollData.filter(
    (employee) => employee.status === "Processed",
  ).length;

  const pendingCount = payrollData.filter(
    (employee) => employee.status === "Pending",
  ).length;

  const totalGross = payrollData.reduce(
    (total, employee) => total + employee.grossSalary,
    0,
  );

  const totalNet = payrollData.reduce(
    (total, employee) => total + employee.netSalary,
    0,
  );

  const totalDeductions = payrollData.reduce(
    (total, employee) => total + employee.deductions,
    0,
  );

  const filteredPayroll = useMemo(() => {
    const searchValue = search.toLowerCase();

    return payrollData.filter((employee) => {
      const matchesSearch =
        employee.employee.toLowerCase().includes(searchValue) ||
        employee.code.toLowerCase().includes(searchValue) ||
        employee.branch.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || employee.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [payrollData, search, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader title="Payroll Dashboard" />
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#111111]">Payroll Period</p>

          <p className="mt-1 text-xs text-gray-500">
            Review and manage employee payroll for the selected period
          </p>
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays size={18} className="text-[#C51F32]" />

          <select
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
            defaultValue="August 2026"
          >
            <option>August 2026</option>
            <option>July 2026</option>
            <option>June 2026</option>
            <option>May 2026</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <PayrollStat
          label="Total Employees"
          value={payrollData.length}
          icon={Users}
        />

        <PayrollStat
          label="Processed"
          value={processedCount}
          icon={CheckCircle2}
          valueClass="text-green-600"
        />

        <PayrollStat
          label="Pending"
          value={pendingCount}
          icon={AlertCircle}
          valueClass="text-orange-600"
        />

        <PayrollStat
          label="Gross Salary"
          value={formatCurrency(totalGross)}
          icon={Wallet}
          valueClass="text-[#C51F32]"
        />

        <PayrollStat
          label="Deductions"
          value={formatCurrency(totalDeductions)}
          icon={IndianRupee}
          valueClass="text-red-600"
        />

        <PayrollStat
          label="Net Salary"
          value={formatCurrency(totalNet)}
          icon={IndianRupee}
          valueClass="text-green-600"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <QuickAction
          title="Process Payroll"
          description="Calculate salary and generate payroll"
          icon={Wallet}
          onClick={() => navigate("/payroll/processing")}
        />

        <QuickAction
          title="Salary Deductions"
          description="Manage advances, penalties and recoveries"
          icon={IndianRupee}
          onClick={() => navigate("/payroll/deductions")}
        />

        <QuickAction
          title="PF & ESI"
          description="View statutory employee and employer contributions"
          icon={CheckCircle2}
          onClick={() => navigate("/payroll/statutory")}
        />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#333333]">
              Search Employee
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
                placeholder="Search employee, code or branch..."
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#333333]">
              Payroll Status
            </label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
            >
              <option value="All">All Status</option>
              <option value="Processed">Processed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#111111]">
              Employee Payroll
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Payroll summary for the selected period
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {filteredPayroll.length} Employees
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <TableHeader>Employee</TableHeader>
                <TableHeader>Branch</TableHeader>
                <TableHeader>Working Days</TableHeader>
                <TableHeader>Working Hours</TableHeader>
                <TableHeader>Overtime</TableHeader>
                <TableHeader>Gross Salary</TableHeader>
                <TableHeader>Deductions</TableHeader>
                <TableHeader>Net Salary</TableHeader>
                <TableHeader>Status</TableHeader>
                <TableHeader>Action</TableHeader>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredPayroll.map((employee) => (
                <tr key={employee.id} className="transition hover:bg-[#FDF1F3]">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-[#111111]">
                      {employee.employee}
                    </p>

                    <p className="mt-0.5 text-xs text-gray-500">
                      {employee.code}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {employee.branch}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {employee.workingDays}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {employee.workingHours} hrs
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {employee.overtime} hrs
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-700">
                    {formatCurrency(employee.grossSalary)}
                  </td>

                  <td className="px-5 py-4 text-sm text-red-600">
                    {formatCurrency(employee.deductions)}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                    {formatCurrency(employee.netSalary)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[employee.status]}`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedEmployee(employee)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#C51F32] transition hover:bg-[#FDF1F3]"
                    >
                      View
                      <Eye size={14} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPayroll.length === 0 && (
                <tr>
                  <td
                    colSpan="10"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No payroll records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-5 py-3">
          <p className="text-xs text-gray-500">
            Showing {filteredPayroll.length} of {payrollData.length} employees
          </p>
        </div>
      </div>
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-4">
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-5xl">
              <Payslip
                employee={selectedEmployee}
                payrollMonth="August 2026"
                onPrint={() => window.print()}
                onClose={() => setSelectedEmployee(null)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PayrollStat({
  label,
  value,
  icon: Icon,
  valueClass = "text-[#111111]",
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500">{label}</p>

          <h2 className={`mt-2 truncate text-2xl font-bold ${valueClass}`}>
            {value}
          </h2>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

/* =========================
   Quick Action
========================= */

function QuickAction({ title, description, icon: Icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:border-[#C51F32]/30 hover:bg-[#FDF1F3]"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
          <Icon size={21} />
        </div>

        <div>
          <p className="text-sm font-semibold text-[#111111]">{title}</p>

          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>
      </div>

      <ArrowRight
        size={18}
        className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#C51F32]"
      />
    </button>
  );
}

/* =========================
   Table Header
========================= */

function TableHeader({ children }) {
  return (
    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
      {children}
    </th>
  );
}

export default PayrollDashboard;
