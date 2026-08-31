import { useMemo, useState } from "react";
import {
  ShieldCheck,
  User,
  CalendarDays,
  IndianRupee,
  Users,
  Building2,
  AlertCircle,
} from "lucide-react";
import DashboardLayout from "../layout/DashboardLayout";

const employees = [
  {
    id: 1,
    name: "Arun Kumar",
    code: "KOC-SEC-26-001",
    branch: "Kochi",
    basicSalary: 18000,
    grossSalary: 26000,
  },
  {
    id: 2,
    name: "Rahul Thomas",
    code: "KOC-SEC-26-002",
    branch: "Kochi",
    basicSalary: 20000,
    grossSalary: 29000,
  },
  {
    id: 3,
    name: "Vishnu Raj",
    code: "KOC-SEC-26-003",
    branch: "Ernakulam",
    basicSalary: 17500,
    grossSalary: 24500,
  },
  {
    id: 4,
    name: "Akhil Thomas",
    code: "KOC-SEC-26-004",
    branch: "Kochi",
    basicSalary: 16000,
    grossSalary: 22000,
  },
];

function PayrollStatuatory() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [payPeriod, setPayPeriod] = useState("August 2026");

  const employee = employees.find(
    (item) => item.id === Number(selectedEmployeeId),
  );

  const statutory = useMemo(() => {
    if (!employee) {
      return {
        employeePF: 0,
        employerPF: 0,
        employeeESI: 0,
        employerESI: 0,
        totalEmployee: 0,
        totalEmployer: 0,
      };
    }

    /*
      UI demonstration rates only.
      Final statutory rules should come from backend/configuration.
    */

    const employeePF = Math.round(employee.basicSalary * 0.12);
    const employerPF = Math.round(employee.basicSalary * 0.12);

    const employeeESI =
      employee.grossSalary <= 21000
        ? Math.round(employee.grossSalary * 0.0075)
        : 0;

    const employerESI =
      employee.grossSalary <= 21000
        ? Math.round(employee.grossSalary * 0.0325)
        : 0;

    return {
      employeePF,
      employerPF,
      employeeESI,
      employerESI,
      totalEmployee: employeePF + employeeESI,
      totalEmployer: employerPF + employerESI,
    };
  }, [employee]);

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF1F3] text-[#C51F32]">
                <ShieldCheck size={21} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-[#111111]">
                  PF & ESI Management
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  View employee and employer statutory contributions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
              <CalendarDays size={15} />

              <span>Pay Period:</span>

              <span className="font-semibold text-gray-700">{payPeriod}</span>
            </div>
          </div>
        </div>

        {/* Employee Selection */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <User size={18} className="text-[#C51F32]" />

            <h3 className="text-sm font-semibold text-[#111111]">
              Employee & Pay Period
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Employee
              </label>

              <select
                value={selectedEmployeeId}
                onChange={(e) => setSelectedEmployeeId(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              >
                <option value="">Select Employee</option>

                {employees.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {item.code}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Pay Period
              </label>

              <select
                value={payPeriod}
                onChange={(e) => setPayPeriod(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              >
                <option>August 2026</option>
                <option>July 2026</option>
                <option>June 2026</option>
                <option>May 2026</option>
              </select>
            </div>
          </div>

          {employee && (
            <div className="mt-4 grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 sm:grid-cols-3">
              <InfoItem label="Employee" value={employee.name} />

              <InfoItem
                label="Basic Salary"
                value={formatCurrency(employee.basicSalary)}
              />

              <InfoItem
                label="Gross Salary"
                value={formatCurrency(employee.grossSalary)}
              />
            </div>
          )}
        </div>

        {/* PF */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <StatutoryCard title="Provident Fund (PF)" icon={Users}>
            <ContributionRow
              label="Employee PF"
              description="Employee contribution"
              value={formatCurrency(statutory.employeePF)}
            />

            <ContributionRow
              label="Employer PF"
              description="Employer contribution"
              value={formatCurrency(statutory.employerPF)}
            />

            <TotalRow
              label="Total PF Contribution"
              value={formatCurrency(
                statutory.employeePF + statutory.employerPF,
              )}
            />
          </StatutoryCard>

          {/* ESI */}
          <StatutoryCard
            title="Employee State Insurance (ESI)"
            icon={Building2}
          >
            <ContributionRow
              label="Employee ESI"
              description="Employee contribution"
              value={formatCurrency(statutory.employeeESI)}
            />

            <ContributionRow
              label="Employer ESI"
              description="Employer contribution"
              value={formatCurrency(statutory.employerESI)}
            />

            <TotalRow
              label="Total ESI Contribution"
              value={formatCurrency(
                statutory.employeeESI + statutory.employerESI,
              )}
            />
          </StatutoryCard>
        </div>

        {/* Contribution Summary */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <IndianRupee size={18} className="text-[#C51F32]" />

            <div>
              <h3 className="text-sm font-semibold text-[#111111]">
                Contribution Summary
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Combined statutory contribution for the selected employee
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard
              label="Employee PF"
              value={formatCurrency(statutory.employeePF)}
            />

            <SummaryCard
              label="Employer PF"
              value={formatCurrency(statutory.employerPF)}
            />

            <SummaryCard
              label="Employee ESI"
              value={formatCurrency(statutory.employeeESI)}
            />

            <SummaryCard
              label="Employer ESI"
              value={formatCurrency(statutory.employerESI)}
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">
                Total Employee Contribution
              </p>

              <p className="mt-2 text-xl font-bold text-red-600">
                {formatCurrency(statutory.totalEmployee)}
              </p>
            </div>

            <div className="rounded-xl bg-[#FDF1F3] p-4">
              <p className="text-xs text-gray-500">
                Total Employer Contribution
              </p>

              <p className="mt-2 text-xl font-bold text-[#C51F32]">
                {formatCurrency(statutory.totalEmployer)}
              </p>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-yellow-600" />

          <div>
            <p className="text-sm font-semibold text-yellow-800">
              Statutory Configuration
            </p>

            <p className="mt-1 text-xs leading-5 text-yellow-700">
              PF and ESI values shown here are for UI demonstration. Final
              contribution rates, wage ceilings, eligibility and statutory rules
              should be configured according to the applicable government rules
              before production use.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

/* =========================
   Reusable Components
========================= */

function StatutoryCard({ title, icon: Icon, children }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Icon size={18} className="text-[#C51F32]" />

        <h3 className="text-sm font-semibold text-[#111111]">{title}</h3>
      </div>

      <div className="space-y-3">{children}</div>
    </div>
  );
}

function ContributionRow({ label, description, value }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
      <div>
        <p className="text-sm font-medium text-gray-700">{label}</p>

        <p className="mt-0.5 text-[11px] text-gray-400">{description}</p>
      </div>

      <p className="text-sm font-semibold text-gray-900">{value}</p>
    </div>
  );
}

function TotalRow({ label, value }) {
  return (
    <div className="flex items-center justify-between border-t border-gray-200 pt-4">
      <span className="text-sm font-semibold text-gray-700">{label}</span>

      <span className="text-base font-bold text-[#C51F32]">{value}</span>
    </div>
  );
}

function SummaryCard({ label, value }) {
  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <p className="text-xs text-gray-500">{label}</p>

      <p className="mt-2 text-lg font-bold text-gray-900">{value}</p>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>

      <p className="mt-1 text-sm font-semibold text-gray-800">{value}</p>
    </div>
  );
}

export default PayrollStatuatory;
