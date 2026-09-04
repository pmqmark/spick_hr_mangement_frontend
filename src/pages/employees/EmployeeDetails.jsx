
// src/pages/employee-management/EmployeeDetails.jsx

import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Pencil,
  User,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  Building2,
  CalendarDays,
  Users,
  DollarSign,
  ShieldCheck,
  FileText,
  Download,
  Wallet,
  CheckCircle,
  Clock,
  XCircle,
  ChevronDown,
  ChevronUp,
  MapPinned,
  Timer,
  AlertCircle,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getEmployeeById,
  getEmployeeDocuments,
  getEmployeeAttendance,
  getEmployeeWithdrawals,
} from "../../data/employeeData";

// =====================================================
// EMPLOYEE DETAILS
// =====================================================

function EmployeeDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  // ===================================================
  // LOAD MORE STATES
  // ===================================================

  const [showDocuments, setShowDocuments] = useState(false);
  const [showAttendance, setShowAttendance] = useState(false);

  // ===================================================
  // EMPLOYEE
  // ===================================================

  const employee = useMemo(
    () => getEmployeeById(id),
    [id]
  );

  // ===================================================
  // EMPLOYEE-SPECIFIC DATA
  // ===================================================

  const documents = useMemo(
    () => getEmployeeDocuments(id),
    [id]
  );

  const attendance = useMemo(
    () => getEmployeeAttendance(id),
    [id]
  );

  const withdrawals = useMemo(
    () => getEmployeeWithdrawals(id),
    [id]
  );

  // ===================================================
  // NOT FOUND
  // ===================================================

  if (!employee) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-[#C51F32]">
              <User size={28} />
            </div>

            <h2 className="mt-4 text-xl font-semibold text-[#111111]">
              Employee Not Found
            </h2>

            <p className="mt-2 text-sm text-[#777777]">
              The employee you are looking for does not exist.
            </p>

            <button
              type="button"
              onClick={() => navigate("/employees")}
              className="mt-5 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
            >
              Back to Employees
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // ===================================================
  // INITIALS
  // ===================================================

  const initials = employee.name
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2);

  // ===================================================
  // DATE FORMATTER
  // ===================================================

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ===================================================
  // STATUS STYLE
  // ===================================================

  const getAttendanceStatusStyle = (status) => {
    if (status === "Present") {
      return "bg-green-50 text-green-700";
    }

    if (status === "Late") {
      return "bg-yellow-50 text-yellow-700";
    }

    if (status === "Absent") {
      return "bg-red-50 text-red-700";
    }

    return "bg-gray-50 text-gray-600";
  };

  const getDocumentStatusStyle = (status) => {
    if (status === "Verified") {
      return "bg-green-50 text-green-700";
    }

    return "bg-yellow-50 text-yellow-700";
  };

  const getWithdrawalStatusStyle = (status) => {
    if (status === "Approved") {
      return "bg-green-50 text-green-700";
    }

    if (status === "Rejected") {
      return "bg-red-50 text-red-700";
    }

    return "bg-yellow-50 text-yellow-700";
  };

  // ===================================================
  // RETURN
  // ===================================================

  return (
    <DashboardLayout>

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() => navigate("/employees")}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E5] bg-white text-[#555555] transition hover:bg-[#F7F7F7] hover:text-[#C51F32]"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-[#111111]">
              Employee Details
            </h1>

            <p className="mt-1 text-sm text-[#777777]">
              View employee information and records.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={() =>
            navigate(`/employees/${employee.id}/edit`)
          }
          className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
        >
          <Pencil size={17} />
          Edit Employee
        </button>

      </div>


      {/* =================================================
          EMPLOYEE PROFILE
      ================================================= */}

      <div className="mb-6 rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#FDF1F3] text-2xl font-bold text-[#C51F32]">
            {initials}
          </div>

          <div className="flex-1">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">

              <h2 className="text-xl font-bold text-[#111111]">
                {employee.name}
              </h2>

              <span
                className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${
                  employee.status === "Active"
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {employee.status}
              </span>

            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#777777]">

              <span className="font-medium text-[#555555]">
                {employee.employeeCode}
              </span>

              <span>
                {employee.designation}
              </span>

              <span>
                {employee.branch}
              </span>

            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          PERSONAL INFORMATION
      ================================================= */}

      <div className="mb-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="border-b border-[#EEEEEE] px-5 py-4">
          <h2 className="text-base font-semibold text-[#111111]">
            Personal Information
          </h2>

          <p className="mt-1 text-xs text-[#888888]">
            Basic personal information of the employee.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

          <InfoItem
            icon={User}
            label="Full Name"
            value={employee.name}
          />

          <InfoItem
            icon={Phone}
            label="Mobile Number"
            value={employee.mobile}
          />

          <InfoItem
            icon={Mail}
            label="Email Address"
            value={employee.email}
          />

          <InfoItem
            icon={CalendarDays}
            label="Date of Birth"
            value={formatDate(employee.dateOfBirth)}
          />

          <InfoItem
            icon={User}
            label="Gender"
            value={employee.gender}
          />

          <InfoItem
            icon={ShieldCheck}
            label="Blood Group"
            value={employee.bloodGroup}
          />

          <InfoItem
            icon={MapPin}
            label="Address"
            value={employee.address}
            full
          />

        </div>

      </div>


      {/* =================================================
          EMPLOYMENT INFORMATION
      ================================================= */}

      <div className="mb-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="border-b border-[#EEEEEE] px-5 py-4">
          <h2 className="text-base font-semibold text-[#111111]">
            Employment Information
          </h2>

          <p className="mt-1 text-xs text-[#888888]">
            Job, branch, salary and reporting information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

          <InfoItem
            icon={CalendarDays}
            label="Joining Date"
            value={formatDate(employee.joiningDate)}
          />

          <InfoItem
            icon={Building2}
            label="Branch"
            value={employee.branch}
          />

          <InfoItem
            icon={Briefcase}
            label="Department"
            value={employee.department}
          />

          <InfoItem
            icon={Briefcase}
            label="Designation"
            value={employee.designation}
          />

          <InfoItem
            icon={Clock}
            label="Shift"
            value={employee.shift}
          />

          <InfoItem
            icon={DollarSign}
            label="Monthly Salary"
            value={`₹${Number(employee.salary).toLocaleString("en-IN")}`}
          />

          <InfoItem
            icon={Users}
            label="Supervisor"
            value={employee.supervisor}
          />

          <InfoItem
            icon={Users}
            label="Reporting Manager"
            value={employee.reportingManager}
          />

          <InfoItem
            icon={Building2}
            label="Client Venue"
            value={employee.clientVenue}
          />

        </div>

      </div>


      {/* =================================================
          EMERGENCY CONTACT
      ================================================= */}

      <div className="mb-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="border-b border-[#EEEEEE] px-5 py-4">
          <h2 className="text-base font-semibold text-[#111111]">
            Emergency Contact
          </h2>

          <p className="mt-1 text-xs text-[#888888]">
            Emergency contact information for this employee.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-3">

          <InfoItem
            icon={User}
            label="Contact Name"
            value={employee.emergencyContact?.name}
          />

          <InfoItem
            icon={Users}
            label="Relationship"
            value={employee.emergencyContact?.relationship}
          />

          <InfoItem
            icon={Phone}
            label="Contact Number"
            value={employee.emergencyContact?.mobile}
          />

        </div>

      </div>


      {/* =================================================
          FIRST LOAD MORE - DOCUMENTS
      ================================================= */}

      {!showDocuments && (
        <div className="mb-6 flex justify-center">

          <button
            type="button"
            onClick={() => setShowDocuments(true)}
            className="flex items-center gap-2 rounded-lg border border-[#C51F32] bg-white px-6 py-2.5 text-sm font-semibold text-[#C51F32] transition hover:bg-[#FDF1F3]"
          >
            Load More
            <ChevronDown size={17} />
          </button>

        </div>
      )}


      {/* =================================================
          DOCUMENTS
      ================================================= */}

      {showDocuments && (
        <div className="mb-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

          <div className="flex flex-col gap-3 border-b border-[#EEEEEE] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Documents
              </h2>

              <p className="mt-1 text-xs text-[#888888]">
                Documents uploaded for {employee.name}.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-[#FDF1F3] px-3 py-1.5 text-xs font-semibold text-[#C51F32]">
              <FileText size={14} />
              {documents.length} Documents
            </div>

          </div>

          <div className="p-5">

            {documents.length > 0 ? (
              <div className="space-y-3">

                {documents.map((document) => (
                  <div
                    key={document.id}
                    className="flex flex-col gap-4 rounded-lg border border-[#EEEEEE] p-4 transition hover:bg-[#FCFCFC] sm:flex-row sm:items-center sm:justify-between"
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                        <FileText size={19} />
                      </div>

                      <div>

                        <p className="text-sm font-semibold text-[#222222]">
                          {document.documentType}
                        </p>

                        <p className="mt-1 text-xs text-[#888888]">
                          {document.fileName}
                        </p>

                        <p className="mt-1 text-xs text-[#777777]">
                          Document No: {document.documentNumber}
                        </p>

                      </div>

                    </div>

                    <div className="flex items-center gap-3">

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getDocumentStatusStyle(
                          document.status
                        )}`}
                      >
                        {document.status}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          alert(
                            `Opening ${document.fileName}`
                          )
                        }
                        className="flex items-center gap-1.5 rounded-lg border border-[#DDDDDD] bg-white px-3 py-2 text-xs font-medium text-[#555555] transition hover:border-[#C51F32] hover:text-[#C51F32]"
                      >
                        <Download size={14} />
                        View
                      </button>

                    </div>

                  </div>
                ))}

              </div>
            ) : (
              <EmptyState
                icon={FileText}
                title="No documents found"
                message={`No documents have been added for ${employee.name}.`}
              />
            )}

          </div>

        </div>
      )}


      {/* =================================================
          SECOND LOAD MORE - ATTENDANCE
      ================================================= */}

      {showDocuments && !showAttendance && (
        <div className="mb-6 flex justify-center">

          <button
            type="button"
            onClick={() => setShowAttendance(true)}
            className="flex items-center gap-2 rounded-lg border border-[#C51F32] bg-white px-6 py-2.5 text-sm font-semibold text-[#C51F32] transition hover:bg-[#FDF1F3]"
          >
            Load More
            <ChevronDown size={17} />
          </button>

        </div>
      )}


      {/* =================================================
          ATTENDANCE
      ================================================= */}

      {showAttendance && (
        <div className="mb-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

          <div className="flex flex-col gap-3 border-b border-[#EEEEEE] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Attendance
              </h2>

              <p className="mt-1 text-xs text-[#888888]">
                Attendance records for {employee.name}.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-[#FDF1F3] px-3 py-1.5 text-xs font-semibold text-[#C51F32]">
              <CalendarDays size={14} />
              {attendance.length} Records
            </div>

          </div>

          <div className="p-5">

            {attendance.length > 0 ? (
              <div className="overflow-x-auto">

                <table className="w-full min-w-[850px]">

                  <thead>
                    <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                        Date
                      </th>

                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                        Check In
                      </th>

                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                        Check Out
                      </th>

                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                        Working Hours
                      </th>

                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                        Location
                      </th>

                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                        Status
                      </th>

                    </tr>
                  </thead>

                  <tbody>

                    {attendance.map((record) => (
                      <tr
                        key={record.id}
                        className="border-b border-[#F0F0F0] transition hover:bg-[#FCFCFC]"
                      >

                        <td className="px-4 py-4">

                          <div className="flex items-center gap-2">

                            <CalendarDays
                              size={15}
                              className="text-[#999999]"
                            />

                            <span className="text-sm font-medium text-[#333333]">
                              {record.date}
                            </span>

                          </div>

                        </td>

                        <td className="px-4 py-4">

                          <div className="flex items-center gap-2">

                            <Clock
                              size={15}
                              className="text-[#999999]"
                            />

                            <span className="text-sm text-[#555555]">
                              {record.checkIn}
                            </span>

                          </div>

                        </td>

                        <td className="px-4 py-4">

                          <div className="flex items-center gap-2">

                            <Clock
                              size={15}
                              className="text-[#999999]"
                            />

                            <span className="text-sm text-[#555555]">
                              {record.checkOut}
                            </span>

                          </div>

                        </td>

                        <td className="px-4 py-4">

                          <div className="flex items-center gap-2">

                            <Timer
                              size={15}
                              className="text-[#999999]"
                            />

                            <span className="text-sm text-[#555555]">
                              {record.workingHours}
                            </span>

                          </div>

                        </td>

                        <td className="px-4 py-4">

                          <div className="flex items-center gap-2">

                            <MapPinned
                              size={15}
                              className="text-[#999999]"
                            />

                            <span className="text-sm text-[#555555]">
                              {record.location}
                            </span>

                          </div>

                        </td>

                        <td className="px-4 py-4">

                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getAttendanceStatusStyle(
                              record.status
                            )}`}
                          >
                            {record.status}
                          </span>

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="No attendance records"
                message={`No attendance records have been added for ${employee.name}.`}
              />
            )}

          </div>

        </div>
      )}


      {/* =================================================
          WITHDRAWAL RECORDS
      ================================================= */}

      {withdrawals.length > 0 && (
        <div className="mb-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

          <div className="border-b border-[#EEEEEE] px-5 py-4">

            <h2 className="text-base font-semibold text-[#111111]">
              Withdrawal Records
            </h2>

            <p className="mt-1 text-xs text-[#888888]">
              Employee resignation and withdrawal history.
            </p>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[750px]">

              <thead>

                <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Date
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Reason
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Remarks
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {withdrawals.map((withdrawal) => (
                  <tr
                    key={withdrawal.id}
                    className="border-b border-[#F0F0F0]"
                  >

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <CalendarDays
                          size={15}
                          className="text-[#999999]"
                        />

                        <span className="text-sm text-[#555555]">
                          {withdrawal.withdrawalDate}
                        </span>

                      </div>

                    </td>

                    <td className="px-5 py-4">

                      <span className="text-sm font-medium text-[#333333]">
                        {withdrawal.reason}
                      </span>

                    </td>

                    <td className="px-5 py-4">

                      <span className="text-sm text-[#666666]">
                        {withdrawal.remarks || "No remarks"}
                      </span>

                    </td>

                    <td className="px-5 py-4">

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getWithdrawalStatusStyle(
                          withdrawal.status
                        )}`}
                      >
                        {withdrawal.status}
                      </span>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>
      )}


      {/* =================================================
          COLLAPSE BUTTONS
      ================================================= */}

      {showAttendance && (
        <div className="mb-8 flex justify-center gap-3">

          <button
            type="button"
            onClick={() => {
              setShowAttendance(false);
            }}
            className="flex items-center gap-2 rounded-lg border border-[#DDDDDD] bg-white px-5 py-2.5 text-sm font-medium text-[#666666] transition hover:bg-[#F7F7F7]"
          >
            Hide Attendance
            <ChevronUp size={17} />
          </button>

          <button
            type="button"
            onClick={() => {
              setShowAttendance(false);
              setShowDocuments(false);
            }}
            className="flex items-center gap-2 rounded-lg border border-[#C51F32] bg-white px-5 py-2.5 text-sm font-medium text-[#C51F32] transition hover:bg-[#FDF1F3]"
          >
            Hide All
            <ChevronUp size={17} />
          </button>

        </div>
      )}

    </DashboardLayout>
  );
}

// =====================================================
// INFO ITEM
// =====================================================

function InfoItem({
  icon: Icon,
  label,
  value,
  full = false,
}) {
  return (
    <div className={full ? "md:col-span-2 lg:col-span-3" : ""}>

      <div className="flex items-start gap-3">

        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F8F8] text-[#777777]">
          <Icon size={17} />
        </div>

        <div className="min-w-0">

          <p className="text-xs font-medium uppercase tracking-wide text-[#999999]">
            {label}
          </p>

          <p className="mt-1 break-words text-sm font-medium text-[#333333]">
            {value || "—"}
          </p>

        </div>

      </div>

    </div>
  );
}

// =====================================================
// EMPTY STATE
// =====================================================

function EmptyState({
  icon: Icon,
  title,
  message,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#DDDDDD] px-5 py-10 text-center">

      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F7F7] text-[#AAAAAA]">
        <Icon size={22} />
      </div>

      <p className="mt-3 text-sm font-semibold text-[#555555]">
        {title}
      </p>

      <p className="mt-1 max-w-sm text-xs leading-5 text-[#999999]">
        {message}
      </p>

    </div>
  );
}

export default EmployeeDetails;

