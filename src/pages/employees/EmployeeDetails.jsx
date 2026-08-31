import React from "react";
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
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

// =====================================================
// DUMMY EMPLOYEE DATA
// =====================================================

const employees = [
  {
    id: 1,
    code: "KOC-SEC-26-001",
    name: "Arun Kumar",
    mobile: "9876543210",
    email: "arun.kumar@example.com",
    address: "Kochi, Kerala",
    dateOfBirth: "15 May 1998",
    gender: "Male",
    bloodGroup: "O+",

    joiningDate: "10 Aug 2026",
    department: "Security",
    designation: "Security Guard",
    branch: "Kochi",
    shift: "Morning Shift",
    salary: "18000",
    supervisor: "Rahul Raj",
    reportingManager: "Branch Manager - Kochi",
    clientVenue: "Lulu Mall Kochi",

    emergencyName: "Ramesh Kumar",
    emergencyRelationship: "Father",
    emergencyMobile: "9876543200",

    status: "Active",
  },

  {
    id: 2,
    code: "KOC-SEC-26-002",
    name: "Rahul Raj",
    mobile: "9876543211",
    email: "rahul.raj@example.com",
    address: "Kochi, Kerala",
    dateOfBirth: "20 March 1995",
    gender: "Male",
    bloodGroup: "A+",

    joiningDate: "08 Aug 2026",
    department: "Security",
    designation: "Security Supervisor",
    branch: "Kochi",
    shift: "Evening Shift",
    salary: "25000",
    supervisor: "Suresh Kumar",
    reportingManager: "Branch Manager - Kochi",
    clientVenue: "Infopark Kochi",

    emergencyName: "Anitha Raj",
    emergencyRelationship: "Mother",
    emergencyMobile: "9876543201",

    status: "Active",
  },

  {
    id: 3,
    code: "TSR-SEC-26-001",
    name: "Vishnu Prasad",
    mobile: "9876543212",
    email: "vishnu.prasad@example.com",
    address: "Thrissur, Kerala",
    dateOfBirth: "12 January 1997",
    gender: "Male",
    bloodGroup: "B+",

    joiningDate: "05 Aug 2026",
    department: "Security",
    designation: "Security Guard",
    branch: "Thrissur",
    shift: "Night Shift",
    salary: "18000",
    supervisor: "Rahul Raj",
    reportingManager: "Branch Manager - Thrissur",
    clientVenue: "Sobha City Thrissur",

    emergencyName: "Prasad Kumar",
    emergencyRelationship: "Father",
    emergencyMobile: "9876543202",

    status: "Active",
  },

  {
    id: 4,
    code: "CLT-SEC-26-001",
    name: "Suresh Kumar",
    mobile: "9876543213",
    email: "suresh.kumar@example.com",
    address: "Calicut, Kerala",
    dateOfBirth: "10 October 1996",
    gender: "Male",
    bloodGroup: "AB+",

    joiningDate: "01 Aug 2026",
    department: "Security",
    designation: "Security Guard",
    branch: "Calicut",
    shift: "Morning Shift",
    salary: "18000",
    supervisor: "Anil Raj",
    reportingManager: "Branch Manager - Kochi",
    clientVenue: "Lulu Mall Kochi",

    emergencyName: "Lakshmi Kumar",
    emergencyRelationship: "Mother",
    emergencyMobile: "9876543203",

    status: "Active",
  },

  {
    id: 5,
    code: "TVM-SEC-26-001",
    name: "Anil Raj",
    mobile: "9876543214",
    email: "anil.raj@example.com",
    address: "Trivandrum, Kerala",
    dateOfBirth: "25 July 1994",
    gender: "Male",
    bloodGroup: "O-",

    joiningDate: "28 Jul 2026",
    department: "Security",
    designation: "Security Guard",
    branch: "Trivandrum",
    shift: "Night Shift",
    salary: "18000",
    supervisor: "Rahul Raj",
    reportingManager: "Branch Manager - Thrissur",
    clientVenue: "Infopark Kochi",

    emergencyName: "Rajesh Kumar",
    emergencyRelationship: "Brother",
    emergencyMobile: "9876543204",

    status: "Inactive",
  },
];

// =====================================================
// EMPLOYEE DETAILS
// =====================================================

function EmployeeDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const employee = employees.find(
    (item) => item.id === Number(id)
  );

  // =====================================================
  // EMPLOYEE NOT FOUND
  // =====================================================

  if (!employee) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[400px] flex-col items-center justify-center">

          <User
            size={45}
            className="mb-4 text-gray-300"
          />

          <h2 className="text-lg font-semibold text-[#222222]">
            Employee Not Found
          </h2>

          <p className="mt-1 text-sm text-gray-500">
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
      </DashboardLayout>
    );
  }

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6">

        <button
          type="button"
          onClick={() => navigate("/employees")}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={17} />
          Back to Employees
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">

            {/* Avatar */}

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FDF1F3] text-lg font-bold text-[#C51F32]">
              {employee.name
                .split(" ")
                .map((name) => name[0])
                .join("")
                .slice(0, 2)}
            </div>

            <div>

              <div className="flex flex-wrap items-center gap-3">

                <h1 className="text-2xl font-bold text-[#111111]">
                  {employee.name}
                </h1>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    employee.status === "Active"
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {employee.status}
                </span>

              </div>

              <p className="mt-1 text-sm text-[#777777]">
                {employee.code} • {employee.designation}
              </p>

            </div>

          </div>

          {/* Edit Button */}

          <button
            type="button"
            onClick={() =>
              navigate(`/employees/${employee.id}/edit`)
            }
            className="flex items-center justify-center gap-2 rounded-lg border border-[#C51F32] bg-white px-4 py-2.5 text-sm font-semibold text-[#C51F32] transition hover:bg-[#FDF1F3]"
          >
            <Pencil size={17} />
            Edit Employee
          </button>

        </div>

      </div>


      {/* =================================================
          PERSONAL INFORMATION
      ================================================= */}

      <div className="mb-6 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b border-[#EEEEEE] px-5 py-4">

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
            <User size={18} />
          </div>

          <div>

            <h2 className="text-base font-semibold text-[#111111]">
              Personal Information
            </h2>

            <p className="mt-0.5 text-xs text-[#888888]">
              Basic information about the employee.
            </p>

          </div>

        </div>


        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

          <InfoItem
            icon={<User size={16} />}
            label="Employee Name"
            value={employee.name}
          />

          <InfoItem
            icon={<Phone size={16} />}
            label="Mobile Number"
            value={employee.mobile}
          />

          <InfoItem
            icon={<Mail size={16} />}
            label="Email Address"
            value={employee.email}
          />

          <InfoItem
            icon={<CalendarDays size={16} />}
            label="Date of Birth"
            value={employee.dateOfBirth}
          />

          <InfoItem
            icon={<User size={16} />}
            label="Gender"
            value={employee.gender}
          />

          <InfoItem
            icon={<ShieldCheck size={16} />}
            label="Blood Group"
            value={employee.bloodGroup}
          />

          <InfoItem
            icon={<MapPin size={16} />}
            label="Address"
            value={employee.address}
            full
          />

        </div>

      </div>


      {/* =================================================
          EMPLOYMENT INFORMATION
      ================================================= */}

      <div className="mb-6 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b border-[#EEEEEE] px-5 py-4">

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
            <Briefcase size={18} />
          </div>

          <div>

            <h2 className="text-base font-semibold text-[#111111]">
              Employment Information
            </h2>

            <p className="mt-0.5 text-xs text-[#888888]">
              Job, branch and deployment details.
            </p>

          </div>

        </div>


        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

          <InfoItem
            icon={<CalendarDays size={16} />}
            label="Joining Date"
            value={employee.joiningDate}
          />

          <InfoItem
            icon={<Building2 size={16} />}
            label="Branch"
            value={employee.branch}
          />

          <InfoItem
            icon={<Briefcase size={16} />}
            label="Department"
            value={employee.department}
          />

          <InfoItem
            icon={<ShieldCheck size={16} />}
            label="Designation"
            value={employee.designation}
          />

          <InfoItem
            icon={<Briefcase size={16} />}
            label="Shift"
            value={employee.shift}
          />

          <InfoItem
            icon={<DollarSign size={16} />}
            label="Salary"
            value={`₹${employee.salary}`}
          />

          <InfoItem
            icon={<Users size={16} />}
            label="Supervisor"
            value={employee.supervisor}
          />

          <InfoItem
            icon={<Users size={16} />}
            label="Reporting Manager"
            value={employee.reportingManager}
          />

          <InfoItem
            icon={<Building2 size={16} />}
            label="Client Venue"
            value={employee.clientVenue}
          />

        </div>

      </div>


      {/* =================================================
          EMERGENCY CONTACT
      ================================================= */}

      <div className="mb-8 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b border-[#EEEEEE] px-5 py-4">

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
            <Users size={18} />
          </div>

          <div>

            <h2 className="text-base font-semibold text-[#111111]">
              Emergency Contact
            </h2>

            <p className="mt-0.5 text-xs text-[#888888]">
              Contact details for emergency situations.
            </p>

          </div>

        </div>


        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

          <InfoItem
            icon={<User size={16} />}
            label="Contact Name"
            value={employee.emergencyName}
          />

          <InfoItem
            icon={<Users size={16} />}
            label="Relationship"
            value={employee.emergencyRelationship}
          />

          <InfoItem
            icon={<Phone size={16} />}
            label="Contact Number"
            value={employee.emergencyMobile}
          />

        </div>

      </div>

    </DashboardLayout>
  );
}
      {/* =================================================
          DOCUMENTS
      ================================================= */}

      <div className="mb-6 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b border-[#EEEEEE] px-5 py-4">

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
            <FileText size={18} />
          </div>

          <div>

            <h2 className="text-base font-semibold text-[#111111]">
              Documents
            </h2>

            <p className="mt-0.5 text-xs text-[#888888]">
              Employee identification and employment documents.
            </p>

          </div>

        </div>


        <div className="divide-y divide-[#EEEEEE]">

          {/* Aadhaar Card */}

          <DocumentItem
            name="Aadhaar Card"
            file="aadhaar_arun_kumar.pdf"
            status="Verified"
          />

          {/* PAN Card */}

          <DocumentItem
            name="PAN Card"
            file="pan_arun_kumar.pdf"
            status="Verified"
          />

          {/* Passport Photo */}

          <DocumentItem
            name="Passport Size Photo"
            file="arun_kumar_photo.jpg"
            status="Verified"
          />

          {/* Police Verification */}

          <DocumentItem
            name="Police Verification"
            file="police_verification.pdf"
            status="Pending"
          />

          {/* Joining Document */}

          <DocumentItem
            name="Joining Document"
            file="joining_document.pdf"
            status="Verified"
          />

        </div>

      </div>


      {/* =================================================
          WITHDRAWALS
      ================================================= */}

      <div className="mb-8 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-[#EEEEEE] px-5 py-4">

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <Wallet size={18} />
            </div>

            <div>

              <h2 className="text-base font-semibold text-[#111111]">
                Withdrawals
              </h2>

              <p className="mt-0.5 text-xs text-[#888888]">
                Employee salary advances and withdrawal history.
              </p>

            </div>

          </div>

          <button
            type="button"
            className="rounded-lg bg-[#C51F32] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#A91829]"
          >
            + Add Withdrawal
          </button>

        </div>


        <div className="overflow-x-auto">

          <table className="w-full min-w-[700px]">

            <thead>

              <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Date
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Amount
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Reason
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Status
                </th>

                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {/* Withdrawal 1 */}

              <tr className="border-b border-[#F0F0F0]">

                <td className="px-5 py-4">

                  <div className="flex items-center gap-2">

                    <CalendarDays
                      size={15}
                      className="text-[#999999]"
                    />

                    <span className="text-sm text-[#333333]">
                      15 Aug 2026
                    </span>

                  </div>

                </td>

                <td className="px-5 py-4">

                  <span className="text-sm font-semibold text-[#222222]">
                    ₹5,000
                  </span>

                </td>

                <td className="px-5 py-4">

                  <span className="text-sm text-[#555555]">
                    Salary Advance
                  </span>

                </td>

                <td className="px-5 py-4">

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">

                    <CheckCircle size={13} />

                    Approved

                  </span>

                </td>

                <td className="px-5 py-4 text-right">

                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDDDDD] px-3 py-1.5 text-xs font-medium text-[#555555] transition hover:bg-[#F7F7F7]"
                  >

                    <FileText size={14} />

                    View

                  </button>

                </td>

              </tr>


              {/* Withdrawal 2 */}

              <tr className="border-b border-[#F0F0F0]">

                <td className="px-5 py-4">

                  <div className="flex items-center gap-2">

                    <CalendarDays
                      size={15}
                      className="text-[#999999]"
                    />

                    <span className="text-sm text-[#333333]">
                      05 Aug 2026
                    </span>

                  </div>

                </td>

                <td className="px-5 py-4">

                  <span className="text-sm font-semibold text-[#222222]">
                    ₹3,000
                  </span>

                </td>

                <td className="px-5 py-4">

                  <span className="text-sm text-[#555555]">
                    Personal Expense
                  </span>

                </td>

                <td className="px-5 py-4">

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">

                    <CheckCircle size={13} />

                    Approved

                  </span>

                </td>

                <td className="px-5 py-4 text-right">

                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDDDDD] px-3 py-1.5 text-xs font-medium text-[#555555] transition hover:bg-[#F7F7F7]"
                  >

                    <FileText size={14} />

                    View

                  </button>

                </td>

              </tr>


              {/* Withdrawal 3 */}

              <tr>

                <td className="px-5 py-4">

                  <div className="flex items-center gap-2">

                    <CalendarDays
                      size={15}
                      className="text-[#999999]"
                    />

                    <span className="text-sm text-[#333333]">
                      20 Jul 2026
                    </span>

                  </div>

                </td>

                <td className="px-5 py-4">

                  <span className="text-sm font-semibold text-[#222222]">
                    ₹2,500
                  </span>

                </td>

                <td className="px-5 py-4">

                  <span className="text-sm text-[#555555]">
                    Medical Expense
                  </span>

                </td>

                <td className="px-5 py-4">

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-semibold text-yellow-700">

                    <Clock size={13} />

                    Pending

                  </span>

                </td>

                <td className="px-5 py-4 text-right">

                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDDDDD] px-3 py-1.5 text-xs font-medium text-[#555555] transition hover:bg-[#F7F7F7]"
                  >

                    <FileText size={14} />

                    View

                  </button>

                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>


// =====================================================
// INFO ITEM COMPONENT
// =====================================================
function InfoItem({ icon, label, value, full = false }) {
  return (
    <div className={full ? "md:col-span-2 lg:col-span-3" : ""}>

      <p className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-[#888888]">
        <span className="text-[#C51F32]">
          {icon}
        </span>

        {label}
      </p>

      <p className="text-sm font-medium text-[#333333]">
        {value || "Not provided"}
      </p>

    </div>
  );
}


// =====================================================
// DOCUMENT ITEM COMPONENT
// =====================================================

function DocumentItem({ name, file, status }) {
  return (
    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 text-gray-500">
          <FileText size={18} />
        </div>

        <div>

          <p className="text-sm font-semibold text-[#333333]">
            {name}
          </p>

          <p className="mt-0.5 text-xs text-[#999999]">
            {file}
          </p>

        </div>

      </div>


      <div className="flex items-center gap-3">

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            status === "Verified"
              ? "bg-green-50 text-green-700"
              : "bg-yellow-50 text-yellow-700"
          }`}
        >

          {status === "Verified" ? (
            <CheckCircle size={13} />
          ) : (
            <Clock size={13} />
          )}

          {status}

        </span>


        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDDDDD] px-3 py-1.5 text-xs font-medium text-[#555555] transition hover:bg-[#F7F7F7]"
        >

          <Download size={14} />

          View

        </button>

      </div>

    </div>
  );
}


export default EmployeeDetails;