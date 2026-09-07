import React from "react";
import { Building2, CalendarDays, Clock3, Printer, User } from "lucide-react";

/* =========================================================
   HELPERS
========================================================= */

function formatCurrency(value = 0) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function numberToWords(number) {
  number = Number(number) || 0;

  if (number === 0) return "Zero Rupees Only";

  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];

  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];

  const convertBelowThousand = (num) => {
    let result = "";

    if (num >= 100) {
      result += `${ones[Math.floor(num / 100)]} Hundred`;
      num %= 100;

      if (num > 0) {
        result += " ";
      }
    }

    if (num >= 20) {
      result += tens[Math.floor(num / 10)];
      num %= 10;

      if (num > 0) {
        result += ` ${ones[num]}`;
      }
    } else if (num > 0) {
      result += ones[num];
    }

    return result;
  };

  let result = "";

  const crore = Math.floor(number / 10000000);
  number %= 10000000;

  const lakh = Math.floor(number / 100000);
  number %= 100000;

  const thousand = Math.floor(number / 1000);
  number %= 1000;

  if (crore > 0) {
    result += `${convertBelowThousand(crore)} Crore`;
  }

  if (lakh > 0) {
    result += `${result ? " " : ""}${convertBelowThousand(lakh)} Lakh`;
  }

  if (thousand > 0) {
    result += `${result ? " " : ""}${convertBelowThousand(thousand)} Thousand`;
  }

  if (number > 0) {
    result += `${result ? " " : ""}${convertBelowThousand(number)}`;
  }

  return `${result} Rupees Only`;
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

function Payslip({
  employee = {},
  payrollMonth = "August 2026",
  onPrint,
  onClose,
}) {
  const {
    employee: employeeName = "Arun Kumar",
    code = "KOC-SEC-26-001",
    branch = "Kochi",
    designation = "Security Officer",
    workingDays = 26,
    workingHours = 208,
    overtime = 12,

    basicSalary = 18000,
    grossSalary = 26000,
    deductions = 2800,
    netSalary = 23200,

    // Optional fields for future API integration
    hra = 0,
    conveyance = 0,
    medical = 0,
    telephone = 0,
    otherEarnings = 0,

    pf = 0,
    esi = 0,
    professionalTax = 0,
    advance = 0,
    loan = 0,
    otherDeductions = 0,
  } = employee;

  const calculatedAllowances =
    Number(grossSalary) - Number(basicSalary) - Number(overtime ? 0 : 0);

  const allowanceAmount =
    hra || conveyance || medical || telephone || otherEarnings
      ? Number(hra) +
        Number(conveyance) +
        Number(medical) +
        Number(telephone) +
        Number(otherEarnings)
      : calculatedAllowances;

  const totalDeductions =
    Number(pf) +
      Number(esi) +
      Number(professionalTax) +
      Number(advance) +
      Number(loan) +
      Number(otherDeductions) || Number(deductions);

  const grossPay = Number(grossSalary);
  const finalNetPay = Number(netSalary) || grossPay - totalDeductions;

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  return (
    <div className="w-full bg-gray-100 p-4 sm:p-6 lg:p-8">
      {/* =====================================================
          ACTION BAR
      ===================================================== */}

      {/* =====================================================
          PAYSLIP
      ===================================================== */}

      <div
        id="payslip"
        className="mx-auto w-full max-w-5xl overflow-hidden border border-gray-200 bg-white shadow-sm"
      >
        {/* ===================================================
            COMPANY HEADER
        =================================================== */}

        <div className="border-b-4 border-[#C51F32] px-5 py-5 sm:px-8">
          <div className="flex items-center justify-between">
            {/* Company */}
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#C51F32] text-white">
                <Building2 size={24} />
              </div>

              <div>
                <h1 className="text-lg font-bold text-gray-900 sm:text-xl">
                  4U HR MANAGEMENT
                </h1>

                <p className="text-xs text-gray-500">
                  Workforce & Payroll Management
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C51F32] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#A9182A]"
              >
                <Printer size={15} />
                <span className="hidden sm:inline">Print</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>

        {/* ===================================================
            TITLE
        =================================================== */}

        <div className="border-b border-gray-200 px-5 py-5 text-center sm:px-8">
          <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-[#111111]">
            Salary Slip
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Monthly Employee Salary Statement
          </p>
        </div>

        {/* ===================================================
            EMPLOYEE INFORMATION
        =================================================== */}

        <div className="border-b border-gray-200">
          <div className="flex items-center gap-2 bg-gray-50 px-5 py-3 sm:px-8">
            <User size={16} className="text-[#C51F32]" />

            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Employee Information
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2">
            {/* Left */}
            <div className="px-5 py-4 sm:border-r sm:border-gray-200 sm:px-8">
              <PayslipInfoRow label="Employee Name" value={employeeName} />

              <PayslipInfoRow label="Employee Code" value={code} />

              <PayslipInfoRow label="Designation" value={designation} />
            </div>

            {/* Right */}
            <div className="border-t border-gray-200 px-5 py-4 sm:border-t-0 sm:px-8">
              <PayslipInfoRow label="Branch" value={branch} />

              <PayslipInfoRow
                label="Working Days"
                value={`${workingDays} Days`}
              />

              <PayslipInfoRow
                label="Working Hours"
                value={`${workingHours} Hours`}
              />
            </div>
          </div>
        </div>

        {/* ===================================================
            ATTENDANCE SUMMARY
        =================================================== */}

        <div className="grid grid-cols-3 border-b border-gray-200 bg-[#FCFCFC]">
          <AttendanceBox
            icon={CalendarDays}
            label="Working Days"
            value={`${workingDays} Days`}
          />

          <AttendanceBox
            icon={Clock3}
            label="Working Hours"
            value={`${workingHours} Hrs`}
            border
          />

          <AttendanceBox
            icon={Clock3}
            label="Overtime"
            value={`${overtime} Hrs`}
          />
        </div>

        {/* ===================================================
            EARNINGS / DEDUCTIONS
        =================================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* =================================================
              EARNINGS
          ================================================= */}

          <div className="sm:border-r sm:border-gray-200">
            <SectionTitle title="Earnings" red />

            <div className="px-5 py-5 sm:px-8">
              <AmountRow label="Basic Salary" amount={basicSalary} />

              {hra > 0 && <AmountRow label="H.R.A." amount={hra} />}

              {conveyance > 0 && (
                <AmountRow label="Conveyance" amount={conveyance} />
              )}

              {medical > 0 && <AmountRow label="Medical" amount={medical} />}

              {telephone > 0 && (
                <AmountRow
                  label="Telephone / Communication"
                  amount={telephone}
                />
              )}

              {otherEarnings > 0 && (
                <AmountRow label="Other Earnings" amount={otherEarnings} />
              )}

              {/* If API doesn't provide individual allowances */}
              {!hra &&
                !conveyance &&
                !medical &&
                !telephone &&
                !otherEarnings &&
                allowanceAmount > 0 && (
                  <AmountRow label="Allowances" amount={allowanceAmount} />
                )}

              {overtime > 0 && <AmountRow label="Overtime" amount={0} />}

              <div className="mt-4 border-t-2 border-gray-200 pt-4">
                <AmountRow label="Gross Pay" amount={grossPay} strong />
              </div>
            </div>
          </div>

          {/* =================================================
              DEDUCTIONS
          ================================================= */}

          <div className="border-t border-gray-200 sm:border-t-0">
            <SectionTitle title="Deductions" />

            <div className="px-5 py-5 sm:px-8">
              <AmountRow label="E.P.F." amount={pf} deduction />

              <AmountRow label="E.S.I." amount={esi} deduction />

              <AmountRow
                label="Professional Tax"
                amount={professionalTax}
                deduction
              />

              <AmountRow label="Advance" amount={advance} deduction />

              <AmountRow label="Loan" amount={loan} deduction />

              <AmountRow
                label="Other Deduction"
                amount={
                  otherDeductions ||
                  (!pf && !esi && !professionalTax && !advance && !loan
                    ? deductions
                    : otherDeductions)
                }
                deduction
              />

              <div className="mt-4 border-t-2 border-gray-200 pt-4">
                <AmountRow
                  label="Total Deduction"
                  amount={totalDeductions}
                  strong
                  deduction
                />
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            GROSS / DEDUCTION SUMMARY
        =================================================== */}

        <div className="grid grid-cols-1 border-t border-gray-200 sm:grid-cols-2">
          <SummaryBox
            label="Gross Pay"
            value={formatCurrency(grossPay)}
            divider
          />

          <SummaryBox
            label="Total Deduction"
            value={formatCurrency(totalDeductions)}
            deduction
          />
        </div>

        {/* ===================================================
            NET PAY
        =================================================== */}

        <div className="border-y-4 border-[#C51F32] bg-[#111111] px-5 py-6 text-white sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                Net Pay
              </p>

              <p className="mt-1 text-3xl font-bold tracking-tight">
                {formatCurrency(finalNetPay)}
              </p>
            </div>

            <div className="sm:max-w-md sm:text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Amount in Words
              </p>

              <p className="mt-1 text-xs font-medium leading-5 text-gray-300">
                {numberToWords(finalNetPay)}
              </p>
            </div>
          </div>
        </div>

        {/* ===================================================
            FOOTER
        =================================================== */}

        <div className="px-5 py-5 sm:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] leading-5 text-gray-400">
              This is a system generated payslip and does not require
              authorization.
            </p>

            <p className="text-[10px] text-gray-400">
              Pay Period: {payrollMonth}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   COMPONENTS
========================================================= */

function PayslipInfoRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-5 border-b border-dashed border-gray-200 py-2.5 last:border-b-0">
      <span className="text-xs text-gray-400">{label}</span>

      <span className="text-right text-xs font-semibold text-gray-700">
        {value}
      </span>
    </div>
  );
}

function AttendanceBox({ icon: Icon, label, value, border = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center px-3 py-4 text-center ${
        border ? "border-x border-gray-200" : ""
      }`}
    >
      <Icon size={16} className="text-[#C51F32]" />

      <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p className="mt-0.5 text-xs font-bold text-gray-700">{value}</p>
    </div>
  );
}

function SectionTitle({ title, red = false }) {
  return (
    <div
      className={`px-5 py-3 sm:px-8 ${red ? "bg-[#FFF5F6]" : "bg-gray-100"}`}
    >
      <h3
        className={`text-xs font-bold uppercase tracking-[0.15em] ${
          red ? "text-[#C51F32]" : "text-gray-600"
        }`}
      >
        {title}
      </h3>
    </div>
  );
}

function AmountRow({ label, amount, strong = false, deduction = false }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-dashed border-gray-200 py-2.5 last:border-b-0">
      <span
        className={`text-xs sm:text-sm ${
          strong ? "font-bold text-gray-900" : "text-gray-600"
        }`}
      >
        {label}
      </span>

      <span
        className={`whitespace-nowrap text-xs sm:text-sm ${
          strong
            ? "font-bold"
            : deduction
              ? "font-medium text-red-600"
              : "font-medium text-gray-700"
        }`}
      >
        {formatCurrency(amount)}
      </span>
    </div>
  );
}

function SummaryBox({ label, value, deduction = false, divider = false }) {
  return (
    <div
      className={`flex items-center justify-between border-b border-gray-200 px-5 py-4 last:border-b-0 sm:border-b-0 sm:px-8 ${
        divider ? "sm:border-r sm:border-gray-200" : ""
      }`}
    >
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </span>

      <span
        className={`text-base font-bold ${
          deduction ? "text-red-600" : "text-[#111111]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default Payslip;
