import { useMemo, useState } from "react";
import {Calculator,CalendarDays,Clock3,User,IndianRupee,Plus,Minus,FileText,Wallet,ShieldCheck,AlertCircle,} from "lucide-react";

const employees = [
  {
    id: 1,
    name: "Arun Kumar",
    code: "KOC-SEC-26-001",
    branch: "Kochi",
    basicSalary: 18000,
    workingDays: 26,
    workingHours: 208,
    overtimeHours: 8,
  },
  {
    id: 2,
    name: "Rahul Thomas",
    code: "KOC-SEC-26-002",
    branch: "Kochi",
    basicSalary: 20000,
    workingDays: 25,
    workingHours: 200,
    overtimeHours: 5,
  },
  {
    id: 3,
    name: "Vishnu Raj",
    code: "KOC-SEC-26-003",
    branch: "Ernakulam",
    basicSalary: 17500,
    workingDays: 24,
    workingHours: 192,
    overtimeHours: 10,
  },
];

function PayrollProcessing() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [payPeriod, setPayPeriod] = useState("August 2026");

  const [allowances, setAllowances] = useState({
    hra: 3000,
    travel: 1500,
    food: 1000,
    other: 0,
  });

  const [deductions, setDeductions] = useState({
    advance: 0,
    penalty: 0,
    uniform: 0,
    other: 0,
  });

  const [overtimeRate, setOvertimeRate] = useState(150);

  const employee = employees.find(
    (item) => item.id === Number(selectedEmployeeId),
  );

  const payroll = useMemo(() => {
    if (!employee) {
      return {
        basicSalary: 0,
        overtime: 0,
        totalAllowances: 0,
        grossSalary: 0,
        employeePF: 0,
        employeeESI: 0,
        totalDeductions: 0,
        netSalary: 0,
        employerPF: 0,
        employerESI: 0,
      };
    }

    const overtime = employee.overtimeHours * overtimeRate;

    const totalAllowances =
      Number(allowances.hra) +
      Number(allowances.travel) +
      Number(allowances.food) +
      Number(allowances.other);

    const grossSalary =
      Number(employee.basicSalary) + overtime + totalAllowances;

    /*
      Placeholder statutory calculations for UI.
      Replace these rates/rules with backend/government-rule configuration
      when payroll logic is integrated.
    */
    const employeePF = Math.round(employee.basicSalary * 0.12);
    const employerPF = Math.round(employee.basicSalary * 0.12);

    const employeeESI =
      grossSalary <= 21000 ? Math.round(grossSalary * 0.0075) : 0;

    const employerESI =
      grossSalary <= 21000 ? Math.round(grossSalary * 0.0325) : 0;

    const totalOtherDeductions =
      Number(deductions.advance) +
      Number(deductions.penalty) +
      Number(deductions.uniform) +
      Number(deductions.other);

    const totalDeductions =
      employeePF + employeeESI + totalOtherDeductions;

    const netSalary = grossSalary - totalDeductions;

    return {
      basicSalary: employee.basicSalary,
      overtime,
      totalAllowances,
      grossSalary,
      employeePF,
      employeeESI,
      totalDeductions,
      netSalary,
      employerPF,
      employerESI,
    };
  }, [employee, allowances, deductions, overtimeRate]);

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  const updateAllowance = (field, value) => {
    setAllowances((current) => ({
      ...current,
      [field]: Number(value) || 0,
    }));
  };

  const updateDeduction = (field, value) => {
    setDeductions((current) => ({
      ...current,
      [field]: Number(value) || 0,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF1F3] text-[#C51F32]">
                <Calculator size={21} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-[#111111]">
                  Payroll Processing
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Calculate salary, statutory deductions and net pay
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
            <CalendarDays size={15} />
            Pay Period:{" "}
            <span className="font-semibold text-gray-700">
              {payPeriod}
            </span>
          </div>
        </div>
      </div>

      {/* Employee & Period */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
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
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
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
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
            >
              <option>August 2026</option>
              <option>July 2026</option>
              <option>June 2026</option>
              <option>May 2026</option>
            </select>
          </div>
        </div>

        {employee && (
          <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-gray-50 p-4 md:grid-cols-4">
            <InfoItem label="Employee Code" value={employee.code} />
            <InfoItem label="Branch" value={employee.branch} />
            <InfoItem
              label="Working Days"
              value={employee.workingDays}
            />
            <InfoItem
              label="Working Hours"
              value={`${employee.workingHours} hrs`}
            />
          </div>
        )}
      </div>

      {/* Attendance & Basic Salary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          title="Attendance & Basic Salary"
          icon={Clock3}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ValueBox
              label="Basic Salary"
              value={formatCurrency(payroll.basicSalary)}
              icon={IndianRupee}
            />

            <ValueBox
              label="Working Days"
              value={employee?.workingDays || "—"}
              icon={CalendarDays}
            />

            <ValueBox
              label="Working Hours"
              value={
                employee ? `${employee.workingHours} hrs` : "—"
              }
              icon={Clock3}
            />

            <ValueBox
              label="Overtime Hours"
              value={
                employee ? `${employee.overtimeHours} hrs` : "—"
              }
              icon={Clock3}
            />
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Overtime Rate / Hour
            </label>

            <div className="relative">
              <IndianRupee
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="number"
                value={overtimeRate}
                onChange={(e) =>
                  setOvertimeRate(Number(e.target.value) || 0)
                }
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              />
            </div>
          </div>
        </SectionCard>

        {/* Allowances */}
        <SectionCard title="Allowances" icon={Plus}>
          <div className="space-y-3">
            <MoneyInput
              label="HRA"
              value={allowances.hra}
              onChange={(value) => updateAllowance("hra", value)}
            />

            <MoneyInput
              label="Travel Allowance"
              value={allowances.travel}
              onChange={(value) => updateAllowance("travel", value)}
            />

            <MoneyInput
              label="Food Allowance"
              value={allowances.food}
              onChange={(value) => updateAllowance("food", value)}
            />

            <MoneyInput
              label="Other Allowances"
              value={allowances.other}
              onChange={(value) => updateAllowance("other", value)}
            />
          </div>
        </SectionCard>
      </div>

      {/* Deductions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard title="Salary Deductions" icon={Minus}>
          <div className="space-y-3">
            <MoneyInput
              label="Salary Advance"
              value={deductions.advance}
              onChange={(value) =>
                updateDeduction("advance", value)
              }
            />

            <MoneyInput
              label="Penalties"
              value={deductions.penalty}
              onChange={(value) =>
                updateDeduction("penalty", value)
              }
            />

            <MoneyInput
              label="Uniform Recovery"
              value={deductions.uniform}
              onChange={(value) =>
                updateDeduction("uniform", value)
              }
            />

            <MoneyInput
              label="Other Deductions"
              value={deductions.other}
              onChange={(value) =>
                updateDeduction("other", value)
              }
            />
          </div>
        </SectionCard>

        {/* Statutory */}
        <SectionCard title="Statutory Contributions" icon={ShieldCheck}>
          <div className="space-y-3">
            <ContributionRow
              label="Employee PF"
              value={formatCurrency(payroll.employeePF)}
            />

            <ContributionRow
              label="Employer PF"
              value={formatCurrency(payroll.employerPF)}
              employer
            />

            <ContributionRow
              label="Employee ESI"
              value={formatCurrency(payroll.employeeESI)}
            />

            <ContributionRow
              label="Employer ESI"
              value={formatCurrency(payroll.employerESI)}
              employer
            />
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg bg-yellow-50 p-3 text-xs text-yellow-700">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />

            <p>
              Statutory calculations shown here are for UI demonstration.
              Final PF/ESI rules should be configured according to the
              applicable government rules before production use.
            </p>
          </div>
        </SectionCard>
      </div>

      {/* Salary Summary */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <Wallet size={18} className="text-[#C51F32]" />

            <div>
              <h3 className="text-sm font-semibold text-[#111111]">
                Salary Summary
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Final payroll calculation
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            label="Basic Salary"
            value={formatCurrency(payroll.basicSalary)}
          />

          <SummaryCard
            label="Overtime"
            value={formatCurrency(payroll.overtime)}
          />

          <SummaryCard
            label="Allowances"
            value={formatCurrency(payroll.totalAllowances)}
          />

          <SummaryCard
            label="Gross Salary"
            value={formatCurrency(payroll.grossSalary)}
          />
        </div>

        <div className="border-t border-gray-200 px-5 py-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <SummaryCard
              label="Total Deductions"
              value={formatCurrency(payroll.totalDeductions)}
              valueClass="text-red-600"
            />

            <SummaryCard
              label="Net Salary"
              value={formatCurrency(payroll.netSalary)}
              valueClass="text-green-600"
            />

            <div className="flex items-center justify-between rounded-xl bg-[#FDF1F3] p-4">
              <div>
                <p className="text-xs text-gray-500">
                  Payroll Status
                </p>

                <p className="mt-1 text-sm font-semibold text-[#C51F32]">
                  {employee ? "Ready for Processing" : "Select Employee"}
                </p>
              </div>

              <FileText size={20} className="text-[#C51F32]" />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
        >
          Save Draft
        </button>

        <button
          type="button"
          disabled={!employee}
          className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#A9182A] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Process Payroll
        </button>
      </div>
    </div>
  );
}

/* =========================
   Reusable Components
========================= */

function SectionCard({ title, icon: Icon, children }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Icon size={18} className="text-[#C51F32]" />

        <h3 className="text-sm font-semibold text-[#111111]">
          {title}
        </h3>
      </div>

      {children}
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-gray-800">
        {value}
      </p>
    </div>
  );
}

function ValueBox({ label, value, icon: Icon }) {
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <div className="flex items-center gap-2 text-gray-400">
        <Icon size={15} />

        <p className="text-xs text-gray-500">{label}</p>
      </div>

      <p className="mt-2 text-base font-semibold text-gray-900">
        {value}
      </p>
    </div>
  );
}

function MoneyInput({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <label className="text-sm text-gray-600">{label}</label>

      <div className="relative w-36">
        <IndianRupee
          size={14}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="number"
          min="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-2 pl-7 pr-2 text-right text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
        />
      </div>
    </div>
  );
}

function ContributionRow({ label, value, employer }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
      <div>
        <p className="text-sm font-medium text-gray-700">{label}</p>

        {employer && (
          <p className="mt-0.5 text-[11px] text-gray-400">
            Employer contribution
          </p>
        )}
      </div>

      <p className="text-sm font-semibold text-gray-900">
        {value}
      </p>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  valueClass = "text-gray-900",
}) {
  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <p className="text-xs text-gray-500">{label}</p>

      <p className={`mt-2 text-lg font-bold ${valueClass}`}>
        {value}
      </p>
    </div>
  );
}

export default PayrollProcessing;