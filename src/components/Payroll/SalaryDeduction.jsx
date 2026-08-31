import { useMemo, useState } from "react";
import {
  IndianRupee,
  User,
  CalendarDays,
  Wallet,
  AlertCircle,
  ReceiptText,
  Plus,
  Trash2,
} from "lucide-react";
import DashboardLayout from "../layout/DashboardLayout";

const employees = [
  {
    id: 1,
    name: "Arun Kumar",
    code: "KOC-SEC-26-001",
    branch: "Kochi",
    grossSalary: 26000,
    netSalary: 23200,
  },
  {
    id: 2,
    name: "Rahul Thomas",
    code: "KOC-SEC-26-002",
    branch: "Kochi",
    grossSalary: 29000,
    netSalary: 25800,
  },
  {
    id: 3,
    name: "Vishnu Raj",
    code: "KOC-SEC-26-003",
    branch: "Ernakulam",
    grossSalary: 24500,
    netSalary: 22000,
  },
  {
    id: 4,
    name: "Akhil Thomas",
    code: "KOC-SEC-26-004",
    branch: "Kochi",
    grossSalary: 22000,
    netSalary: 19900,
  },
];

const deductionTypes = [
  "Salary Advance",
  "Penalty",
  "Uniform Recovery",
  "Other Deduction",
];

function SalaryDeduction() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [payPeriod, setPayPeriod] = useState("August 2026");

  const [deductions, setDeductions] = useState({
    advance: 0,
    penalty: 0,
    uniform: 0,
    other: 0,
  });

  const [history, setHistory] = useState([
    {
      id: 1,
      employee: "Arun Kumar",
      code: "KOC-SEC-26-001",
      type: "Salary Advance",
      amount: 1500,
      period: "August 2026",
      status: "Applied",
    },
    {
      id: 2,
      employee: "Rahul Thomas",
      code: "KOC-SEC-26-002",
      type: "Uniform Recovery",
      amount: 800,
      period: "August 2026",
      status: "Applied",
    },
  ]);

  const employee = employees.find(
    (item) => item.id === Number(selectedEmployeeId),
  );

  const totalDeductions = useMemo(() => {
    return (
      Number(deductions.advance) +
      Number(deductions.penalty) +
      Number(deductions.uniform) +
      Number(deductions.other)
    );
  }, [deductions]);

  const projectedNetSalary = employee
    ? employee.grossSalary - totalDeductions
    : 0;

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  const updateDeduction = (field, value) => {
    setDeductions((current) => ({
      ...current,
      [field]: Math.max(0, Number(value) || 0),
    }));
  };

  const handleApply = () => {
    if (!employee || totalDeductions <= 0) return;

    const items = [
      {
        key: "advance",
        type: "Salary Advance",
      },
      {
        key: "penalty",
        type: "Penalty",
      },
      {
        key: "uniform",
        type: "Uniform Recovery",
      },
      {
        key: "other",
        type: "Other Deduction",
      },
    ];

    const newEntries = items
      .filter((item) => Number(deductions[item.key]) > 0)
      .map((item) => ({
        id: Date.now() + Math.random(),
        employee: employee.name,
        code: employee.code,
        type: item.type,
        amount: Number(deductions[item.key]),
        period: payPeriod,
        status: "Applied",
      }));

    setHistory((current) => [...newEntries, ...current]);

    setDeductions({
      advance: 0,
      penalty: 0,
      uniform: 0,
      other: 0,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF1F3] text-[#C51F32]">
                <ReceiptText size={21} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-[#111111]">
                  Salary Deductions
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Manage employee advances, penalties and salary recoveries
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

        {/* Employee & Period */}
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

              <InfoItem label="Branch" value={employee.branch} />

              <InfoItem
                label="Gross Salary"
                value={formatCurrency(employee.grossSalary)}
              />
            </div>
          )}
        </div>

        {/* Deduction Form */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <MinusIcon />

              <h3 className="text-sm font-semibold text-[#111111]">
                Deduction Details
              </h3>
            </div>

            <div className="space-y-4">
              <MoneyInput
                label="Salary Advance"
                value={deductions.advance}
                onChange={(value) => updateDeduction("advance", value)}
              />

              <MoneyInput
                label="Penalties"
                value={deductions.penalty}
                onChange={(value) => updateDeduction("penalty", value)}
              />

              <MoneyInput
                label="Uniform Recovery"
                value={deductions.uniform}
                onChange={(value) => updateDeduction("uniform", value)}
              />

              <MoneyInput
                label="Other Deductions"
                value={deductions.other}
                onChange={(value) => updateDeduction("other", value)}
              />
            </div>
          </div>

          {/* Summary */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <Wallet size={18} className="text-[#C51F32]" />

              <h3 className="text-sm font-semibold text-[#111111]">
                Deduction Summary
              </h3>
            </div>

            <div className="space-y-3">
              <SummaryRow
                label="Salary Advance"
                value={formatCurrency(deductions.advance)}
              />

              <SummaryRow
                label="Penalties"
                value={formatCurrency(deductions.penalty)}
              />

              <SummaryRow
                label="Uniform Recovery"
                value={formatCurrency(deductions.uniform)}
              />

              <SummaryRow
                label="Other Deductions"
                value={formatCurrency(deductions.other)}
              />
            </div>

            <div className="mt-5 border-t border-gray-200 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">
                  Total Deductions
                </span>

                <span className="text-lg font-bold text-red-600">
                  {formatCurrency(totalDeductions)}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-[#FDF1F3] p-4">
              <p className="text-xs text-gray-500">Projected Net Salary</p>

              <p className="mt-1 text-xl font-bold text-[#C51F32]">
                {employee
                  ? formatCurrency(projectedNetSalary)
                  : "Select Employee"}
              </p>
            </div>

            {!employee && (
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-yellow-50 p-3 text-xs text-yellow-700">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />

                <p>Select an employee to calculate deductions.</p>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() =>
              setDeductions({
                advance: 0,
                penalty: 0,
                uniform: 0,
                other: 0,
              })
            }
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            Clear
          </button>

          <button
            type="button"
            onClick={handleApply}
            disabled={!employee || totalDeductions <= 0}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#A9182A] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={17} />
            Apply Deduction
          </button>
        </div>

        {/* History */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#111111]">
                Deduction History
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Previously applied salary deductions
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {history.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <TableHeader>Employee</TableHeader>
                  <TableHeader>Type</TableHeader>
                  <TableHeader>Amount</TableHeader>
                  <TableHeader>Pay Period</TableHeader>
                  <TableHeader>Status</TableHeader>
                  <TableHeader>Action</TableHeader>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {history.map((item) => (
                  <tr key={item.id} className="transition hover:bg-[#FDF1F3]">
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-[#111111]">
                        {item.employee}
                      </p>

                      <p className="mt-0.5 text-xs text-gray-500">
                        {item.code}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.type}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-red-600">
                      {formatCurrency(item.amount)}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.period}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setHistory((current) =>
                            current.filter((record) => record.id !== item.id),
                          )
                        }
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                        title="Remove deduction"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {history.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-12 text-center text-sm text-gray-500"
                    >
                      No deduction records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

/* =========================
   Reusable Components
========================= */

function MinusIcon() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
      <IndianRupee size={17} />
    </div>
  );
}

function MoneyInput({ label, value, onChange }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <label className="text-sm text-gray-600">{label}</label>

      <div className="relative w-full sm:w-40">
        <IndianRupee
          size={14}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="number"
          min="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-2.5 pl-7 pr-3 text-right text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
        />
      </div>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
      <span className="text-sm text-gray-600">{label}</span>

      <span className="text-sm font-semibold text-gray-800">{value}</span>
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

function TableHeader({ children }) {
  return (
    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
      {children}
    </th>
  );
}

export default SalaryDeduction;
