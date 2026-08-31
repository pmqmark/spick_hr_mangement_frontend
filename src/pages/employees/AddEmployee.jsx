import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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

function AddEmployee() {
  const navigate = useNavigate();

  // =====================================================
  // FORM STATE
  // =====================================================

  const [formData, setFormData] = useState({
    // Personal Information
    name: "",
    mobile: "",
    email: "",
    address: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",

    // Employment Information
    joiningDate: "",
    department: "",
    designation: "",
    branch: "",
    shift: "",
    salary: "",
    supervisor: "",
    reportingManager: "",
    clientVenue: "",

    // Emergency Contact
    emergencyName: "",
    emergencyRelationship: "",
    emergencyMobile: "",
  });

  // =====================================================
  // HANDLE INPUT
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

    console.log("Employee Data:", formData);

    // Backend integration will be added later.
    // For now, return to employee list.

    navigate("/employees");
  };

  // =====================================================
  // CANCEL
  // =====================================================

  const handleCancel = () => {
    navigate("/employees");
  };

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

        <div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Add Employee
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Register a new employee and add their employment details.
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

          {/* Section Header */}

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


          {/* Fields */}

          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

            {/* Employee Name */}

            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Employee Name <span className="text-[#C51F32]">*</span>
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter employee name"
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
                  placeholder="9876543210"
                  required
                  className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-9 pr-3.5 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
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
                placeholder="employee@example.com"
                className="w-full rounded-lg border border-[#DDDDDD] px-3.5 py-2.5 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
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
                  placeholder="Enter complete address"
                  rows="3"
                  className="w-full resize-none rounded-lg border border-[#DDDDDD] py-2.5 pl-9 pr-3.5 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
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
                Job, branch and deployment details.
              </p>
            </div>

          </div>


          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

            {/* Joining Date */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Joining Date <span className="text-[#C51F32]">*</span>
              </label>

              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#DDDDDD] px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />
            </div>


            {/* Department */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Department <span className="text-[#C51F32]">*</span>
              </label>

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select department</option>
                <option value="Security">Security</option>
                <option value="Housekeeping">Housekeeping</option>
                <option value="Manpower">Manpower</option>
                <option value="Administration">Administration</option>
              </select>
            </div>


            {/* Designation */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Designation <span className="text-[#C51F32]">*</span>
              </label>

              <select
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select designation</option>
                <option value="Security Guard">Security Guard</option>
                <option value="Security Supervisor">Security Supervisor</option>
                <option value="Housekeeping Staff">Housekeeping Staff</option>
                <option value="Field Staff">Field Staff</option>
                <option value="Office Staff">Office Staff</option>
              </select>
            </div>


            {/* Branch */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Branch <span className="text-[#C51F32]">*</span>
              </label>

              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select branch</option>
                <option value="Kochi">Kochi</option>
                <option value="Thrissur">Thrissur</option>
                <option value="Calicut">Calicut</option>
                <option value="Trivandrum">Trivandrum</option>
              </select>
            </div>


            {/* Shift */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Shift
              </label>

              <select
                name="shift"
                value={formData.shift}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select shift</option>
                <option value="Morning Shift">Morning Shift</option>
                <option value="Evening Shift">Evening Shift</option>
                <option value="Night Shift">Night Shift</option>
              </select>
            </div>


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
                  placeholder="Enter salary"
                  min="0"
                  className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-9 pr-3.5 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

              </div>

            </div>


            {/* Supervisor */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Supervisor
              </label>

              <select
                name="supervisor"
                value={formData.supervisor}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select supervisor</option>
                <option value="Rahul Raj">Rahul Raj</option>
                <option value="Suresh Kumar">Suresh Kumar</option>
                <option value="Anil Raj">Anil Raj</option>
              </select>
            </div>


            {/* Reporting Manager */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Reporting Manager
              </label>

              <select
                name="reportingManager"
                value={formData.reportingManager}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select reporting manager</option>
                <option value="Branch Manager - Kochi">
                  Branch Manager - Kochi
                </option>
                <option value="Branch Manager - Thrissur">
                  Branch Manager - Thrissur
                </option>
              </select>
            </div>


            {/* Client Venue */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Client Venue
              </label>

              <select
                name="clientVenue"
                value={formData.clientVenue}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select client venue</option>
                <option value="Lulu Mall Kochi">Lulu Mall Kochi</option>
                <option value="Infopark Kochi">Infopark Kochi</option>
                <option value="Sobha City Thrissur">
                  Sobha City Thrissur
                </option>
              </select>
            </div>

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
                Contact details for emergency situations.
              </p>
            </div>

          </div>


          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

            {/* Emergency Name */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Contact Name
              </label>

              <input
                type="text"
                name="emergencyName"
                value={formData.emergencyName}
                onChange={handleChange}
                placeholder="Enter contact name"
                className="w-full rounded-lg border border-[#DDDDDD] px-3.5 py-2.5 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />
            </div>


            {/* Relationship */}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#333333]">
                Relationship
              </label>

              <select
                name="emergencyRelationship"
                value={formData.emergencyRelationship}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-sm text-[#333333] outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">Select relationship</option>
                <option value="Father">Father</option>
                <option value="Mother">Mother</option>
                <option value="Spouse">Spouse</option>
                <option value="Brother">Brother</option>
                <option value="Sister">Sister</option>
                <option value="Other">Other</option>
              </select>
            </div>


            {/* Emergency Mobile */}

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
                  placeholder="9876543210"
                  className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-9 pr-3.5 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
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
            onClick={handleCancel}
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
          >
            <Save size={17} />
            Save Employee
          </button>

        </div>

      </form>

    </DashboardLayout>
  );
}

export default AddEmployee;


