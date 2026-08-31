
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  User,
  Briefcase,
  Phone,
  MapPin,
  Users,
  DollarSign,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

// =====================================================
// DUMMY EMPLOYEE DATA
// =====================================================

const employeeData = [
  {
    id: 1,
    name: "Arun Kumar",
    mobile: "9876543210",
    email: "arun.kumar@example.com",
    address: "Kochi, Kerala",
    dateOfBirth: "1998-05-15",
    gender: "Male",
    bloodGroup: "O+",

    joiningDate: "2026-08-10",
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
  },

  {
    id: 2,
    name: "Rahul Raj",
    mobile: "9876543211",
    email: "rahul.raj@example.com",
    address: "Kochi, Kerala",
    dateOfBirth: "1995-03-20",
    gender: "Male",
    bloodGroup: "A+",

    joiningDate: "2026-08-08",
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
  },

  {
    id: 3,
    name: "Vishnu Prasad",
    mobile: "9876543212",
    email: "vishnu.prasad@example.com",
    address: "Thrissur, Kerala",
    dateOfBirth: "1997-01-12",
    gender: "Male",
    bloodGroup: "B+",

    joiningDate: "2026-08-05",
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
  },

  {
    id: 4,
    name: "Suresh Kumar",
    mobile: "9876543213",
    email: "suresh.kumar@example.com",
    address: "Calicut, Kerala",
    dateOfBirth: "1996-10-10",
    gender: "Male",
    bloodGroup: "AB+",

    joiningDate: "2026-08-01",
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
  },

  {
    id: 5,
    name: "Anil Raj",
    mobile: "9876543214",
    email: "anil.raj@example.com",
    address: "Trivandrum, Kerala",
    dateOfBirth: "1994-07-25",
    gender: "Male",
    bloodGroup: "O-",

    joiningDate: "2026-07-28",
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
  },
];

// =====================================================
// EDIT EMPLOYEE
// =====================================================

function EditEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();

  const employee = employeeData.find(
    (item) => item.id === Number(id)
  );

  // =====================================================
  // FORM STATE
  // =====================================================

  const [formData, setFormData] = useState(() => {
    if (!employee) {
      return {
        name: "",
        mobile: "",
        email: "",
        address: "",
        dateOfBirth: "",
        gender: "",
        bloodGroup: "",

        joiningDate: "",
        department: "",
        designation: "",
        branch: "",
        shift: "",
        salary: "",
        supervisor: "",
        reportingManager: "",
        clientVenue: "",

        emergencyName: "",
        emergencyRelationship: "",
        emergencyMobile: "",
      };
    }

    return {
      name: employee.name,
      mobile: employee.mobile,
      email: employee.email,
      address: employee.address,
      dateOfBirth: employee.dateOfBirth,
      gender: employee.gender,
      bloodGroup: employee.bloodGroup,

      joiningDate: employee.joiningDate,
      department: employee.department,
      designation: employee.designation,
      branch: employee.branch,
      shift: employee.shift,
      salary: employee.salary,
      supervisor: employee.supervisor,
      reportingManager: employee.reportingManager,
      clientVenue: employee.clientVenue,

      emergencyName: employee.emergencyName,
      emergencyRelationship: employee.emergencyRelationship,
      emergencyMobile: employee.emergencyMobile,
    };
  });

  // =====================================================
  // HANDLE CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Updated Employee Data:", {
      id: employee.id,
      ...formData,
    });

    // Backend integration will be added later.

    navigate(`/employees/${employee.id}`);
  };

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
            The employee you are trying to edit does not exist.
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
          onClick={() =>
            navigate(`/employees/${employee.id}`)
          }
          className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={17} />
          Back to Employee
        </button>

        <div>

          <h1 className="text-2xl font-bold text-[#111111]">
            Edit Employee
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Update employee information and employment details.
          </p>

        </div>

      </div>


      {/* =================================================
          FORM
      ================================================= */}

      <form onSubmit={handleSubmit}>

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
                Update basic information about the employee.
              </p>

            </div>

          </div>


          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

            {/* Name */}

            <div className="lg:col-span-2">

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Employee Name <span className="text-[#C51F32]">*</span>
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#DDDDDD] px-3.5 py-2.5 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />

            </div>


            {/* Mobile */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Mobile Number <span className="text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <Phone
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-9 pr-3.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

              </div>

            </div>


            {/* Email */}

            <div className="lg:col-span-2">

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />

            </div>


            {/* Date of Birth */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Date of Birth
              </label>

              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />

            </div>


            {/* Gender */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Gender
              </label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

            </div>


            {/* Blood Group */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Blood Group
              </label>

              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select blood group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>

            </div>


            {/* Address */}

            <div className="md:col-span-2 lg:col-span-3">

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Address
              </label>

              <div className="relative">

                <MapPin
                  size={16}
                  className="absolute left-3 top-3 text-gray-400"
                />

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  className="w-full resize-none rounded-lg border border-[#DDDDDD] py-2.5 pl-9 pr-3.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

              </div>

            </div>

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
                Update job, branch and deployment details.
              </p>

            </div>

          </div>


          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

            {/* Joining Date */}

            <FormInput
              label="Joining Date"
              name="joiningDate"
              type="date"
              value={formData.joiningDate}
              onChange={handleChange}
              required
            />

            {/* Department */}

            <FormSelect
              label="Department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              options={[
                "Security",
                "Housekeeping",
                "Manpower",
                "Administration",
              ]}
            />

            {/* Designation */}

            <FormSelect
              label="Designation"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              required
              options={[
                "Security Guard",
                "Security Supervisor",
                "Housekeeping Staff",
                "Field Staff",
                "Office Staff",
              ]}
            />

            {/* Branch */}

            <FormSelect
              label="Branch"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              required
              options={[
                "Kochi",
                "Thrissur",
                "Calicut",
                "Trivandrum",
              ]}
            />

            {/* Shift */}

            <FormSelect
              label="Shift"
              name="shift"
              value={formData.shift}
              onChange={handleChange}
              options={[
                "Morning Shift",
                "Evening Shift",
                "Night Shift",
              ]}
            />

            {/* Salary */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Salary
              </label>

              <div className="relative">

                <DollarSign
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  min="0"
                  className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-9 pr-3.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

              </div>

            </div>


            {/* Supervisor */}

            <FormSelect
              label="Supervisor"
              name="supervisor"
              value={formData.supervisor}
              onChange={handleChange}
              options={[
                "Rahul Raj",
                "Suresh Kumar",
                "Anil Raj",
              ]}
            />

            {/* Reporting Manager */}

            <FormSelect
              label="Reporting Manager"
              name="reportingManager"
              value={formData.reportingManager}
              onChange={handleChange}
              options={[
                "Branch Manager - Kochi",
                "Branch Manager - Thrissur",
              ]}
            />

            {/* Client Venue */}

            <FormSelect
              label="Client Venue"
              name="clientVenue"
              value={formData.clientVenue}
              onChange={handleChange}
              options={[
                "Lulu Mall Kochi",
                "Infopark Kochi",
                "Sobha City Thrissur",
              ]}
            />

          </div>

        </div>


        {/* =================================================
            EMERGENCY CONTACT
        ================================================= */}

        <div className="mb-6 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

          <div className="flex items-center gap-3 border-b border-[#EEEEEE] px-5 py-4">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <Users size={18} />
            </div>

            <div>

              <h2 className="text-base font-semibold text-[#111111]">
                Emergency Contact
              </h2>

              <p className="mt-0.5 text-xs text-[#888888]">
                Update emergency contact information.
              </p>

            </div>

          </div>


          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

            <FormInput
              label="Contact Name"
              name="emergencyName"
              value={formData.emergencyName}
              onChange={handleChange}
            />

            <FormSelect
              label="Relationship"
              name="emergencyRelationship"
              value={formData.emergencyRelationship}
              onChange={handleChange}
              options={[
                "Father",
                "Mother",
                "Spouse",
                "Brother",
                "Sister",
                "Other",
              ]}
            />

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Contact Number
              </label>

              <div className="relative">

                <Phone
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="emergencyMobile"
                  value={formData.emergencyMobile}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-9 pr-3.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            FORM ACTIONS
        ================================================= */}

        <div className="mb-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={() =>
              navigate(`/employees/${employee.id}`)
            }
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
          >
            <Save size={17} />
            Save Changes
          </button>

        </div>

      </form>

    </DashboardLayout>
  );
}


// =====================================================
// FORM INPUT
// =====================================================

function FormInput({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
}) {
  return (
    <div>

      <label className="mb-1.5 block text-sm font-medium text-[#333333]">

        {label}

        {required && (
          <span className="text-[#C51F32]"> *</span>
        )}

      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-lg border border-[#DDDDDD] px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
      />

    </div>
  );
}


// =====================================================
// FORM SELECT
// =====================================================

function FormSelect({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
}) {
  return (
    <div>

      <label className="mb-1.5 block text-sm font-medium text-[#333333]">

        {label}

        {required && (
          <span className="text-[#C51F32]"> *</span>
        )}

      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
      >

        <option value="">
          Select {label.toLowerCase()}
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}

      </select>

    </div>
  );
}

export default EditEmployee;

