
// src/pages/employees/EditEmployee.jsx

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Save,
  User,
  Briefcase,
  Phone,
  AlertCircle,
  DollarSign,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getEmployeeById,
  updateEmployee,
} from "../../data/employeeData";

const EditEmployee = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [employee, setEmployee] = useState(null);

  const [formData, setFormData] = useState({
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
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const foundEmployee = getEmployeeById(id);

    if (!foundEmployee) {
      navigate("/employees");
      return;
    }

    setEmployee(foundEmployee);

    setFormData({
      name: foundEmployee.name || "",
      mobile: foundEmployee.mobile || "",
      email: foundEmployee.email || "",
      address: foundEmployee.address || "",
      dateOfBirth: foundEmployee.dateOfBirth || "",
      gender: foundEmployee.gender || "",
      bloodGroup: foundEmployee.bloodGroup || "",

      joiningDate: foundEmployee.joiningDate || "",
      department: foundEmployee.department || "",
      designation: foundEmployee.designation || "",
      branch: foundEmployee.branch || "",
      shift: foundEmployee.shift || "",
      salary: foundEmployee.salary || "",
      supervisor: foundEmployee.supervisor || "",
      reportingManager:
        foundEmployee.reportingManager || "",
      clientVenue: foundEmployee.clientVenue || "",

      emergencyName:
        foundEmployee.emergencyContact?.name || "",
      emergencyRelationship:
        foundEmployee.emergencyContact?.relationship || "",
      emergencyMobile:
        foundEmployee.emergencyContact?.mobile || "",
    });
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Employee name is required";
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile =
        "Enter a valid 10-digit mobile number";
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email =
        "Enter a valid email address";
    }

    if (!formData.joiningDate) {
      newErrors.joiningDate =
        "Joining date is required";
    }

    if (!formData.department) {
      newErrors.department =
        "Department is required";
    }

    if (!formData.designation) {
      newErrors.designation =
        "Designation is required";
    }

    if (!formData.branch) {
      newErrors.branch = "Branch is required";
    }

    if (!formData.salary) {
      newErrors.salary = "Salary is required";
    }

    if (
      formData.emergencyMobile &&
      !/^\d{10}$/.test(formData.emergencyMobile)
    ) {
      newErrors.emergencyMobile =
        "Enter a valid 10-digit mobile number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate() || !employee) return;

    const updatedEmployee = updateEmployee(
      employee.id,
      {
        name: formData.name.trim(),
        mobile: formData.mobile,
        email: formData.email.trim(),
        address: formData.address.trim(),
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        bloodGroup: formData.bloodGroup,

        joiningDate: formData.joiningDate,
        department: formData.department,
        designation: formData.designation,
        branch: formData.branch,
        shift: formData.shift,
        salary: Number(formData.salary),
        supervisor: formData.supervisor,
        reportingManager:
          formData.reportingManager,
        clientVenue: formData.clientVenue,

        emergencyContact: {
          name: formData.emergencyName,
          relationship:
            formData.emergencyRelationship,
          mobile: formData.emergencyMobile,
        },
      }
    );

    if (updatedEmployee) {
      navigate(`/employees/${updatedEmployee.id}`);
    }
  };

  if (!employee) {
    return (
      <DashboardLayout>
        <div className="p-6">
          <div className="rounded-xl border border-[#E5E5E5] bg-white p-10 text-center shadow-sm text-sm text-[#777777]">
            Loading employee...
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-6">
        <button
          type="button"
          onClick={() =>
            navigate(`/employees/${employee.id}`)
          }
          className="mb-4 flex items-center gap-2 text-sm font-medium text-[#666666] transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={18} />
          Back to Employee
        </button>

        <div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Edit Employee
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            {employee.name} · {employee.employeeCode}
          </p>
        </div>
      </div>

      {/* Main Form Card */}
      <div className="rounded-xl border border-[#E5E5E5] bg-white shadow-sm">
        {/* Card Header */}
        <div className="border-b border-[#EEEEEE] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <User size={20} />
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Employee Information
              </h2>

              <p className="mt-0.5 text-xs text-[#777777]">
                Update the personal, employment, and
                emergency contact information.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Personal Information */}
          <div className="border-b border-[#EEEEEE]">
            <div className="flex items-center gap-3 px-5 pt-5 sm:px-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                <User size={18} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111111]">
                  Personal Information
                </h3>

                <p className="mt-0.5 text-xs text-[#777777]">
                  Basic personal details of the employee.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                required
              />

              <Input
                label="Mobile Number"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                error={errors.mobile}
                required
              />

              <Input
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                type="email"
              />

              <Input
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />

              <Input
                label="Date of Birth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                type="date"
              />

              <Select
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                options={[
                  "Male",
                  "Female",
                  "Other",
                ]}
              />

              <Select
                label="Blood Group"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                options={[
                  "A+",
                  "A-",
                  "B+",
                  "B-",
                  "AB+",
                  "AB-",
                  "O+",
                  "O-",
                ]}
              />
            </div>
          </div>

          {/* Employment Information */}
          <div className="border-b border-[#EEEEEE]">
            <div className="flex items-center gap-3 px-5 pt-5 sm:px-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                <Briefcase size={18} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111111]">
                  Employment Information
                </h3>

                <p className="mt-0.5 text-xs text-[#777777]">
                  Update the employee's job and deployment
                  details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              <Input
                label="Joining Date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                error={errors.joiningDate}
                type="date"
                required
              />

              <Select
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                error={errors.department}
                options={[
                  "Security",
                  "Housekeeping",
                  "Manpower",
                  "Administration",
                ]}
                required
              />

              <Select
                label="Designation"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                error={errors.designation}
                options={[
                  "Security Guard",
                  "Security Supervisor",
                  "Housekeeping Staff",
                  "Field Staff",
                  "Office Staff",
                ]}
                required
              />

              <Select
                label="Branch"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                error={errors.branch}
                options={[
                  "Kochi",
                  "Thrissur",
                  "Calicut",
                  "Trivandrum",
                ]}
                required
              />

              <Select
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

              <Input
                label="Salary"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                error={errors.salary}
                type="number"
                required
                icon={<DollarSign size={16} />}
              />

              <Select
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

              <Select
                label="Reporting Manager"
                name="reportingManager"
                value={formData.reportingManager}
                onChange={handleChange}
                options={[
                  "Branch Manager - Kochi",
                  "Branch Manager - Thrissur",
                ]}
              />

              <Select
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

          {/* Emergency Contact */}
          <div>
            <div className="flex items-center gap-3 px-5 pt-5 sm:px-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                <Phone size={18} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111111]">
                  Emergency Contact
                </h3>

                <p className="mt-0.5 text-xs text-[#777777]">
                  Update the emergency contact information.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              <Input
                label="Contact Name"
                name="emergencyName"
                value={formData.emergencyName}
                onChange={handleChange}
              />

              <Input
                label="Relationship"
                name="emergencyRelationship"
                value={formData.emergencyRelationship}
                onChange={handleChange}
              />

              <Input
                label="Mobile Number"
                name="emergencyMobile"
                value={formData.emergencyMobile}
                onChange={handleChange}
                error={errors.emergencyMobile}
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#EEEEEE] bg-[#FAFAFA] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <button
              type="button"
              onClick={() =>
                navigate(`/employees/${employee.id}`)
              }
              className="rounded-lg border border-[#DDDDDD] bg-white px-5 py-2.5 text-sm font-medium text-[#555555] transition hover:bg-[#F5F5F5]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
            >
              <Save size={18} />
              Update Employee
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

/* ============================================================
   REUSABLE INPUT COMPONENT
============================================================ */

const Input = ({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  required = false,
  icon,
}) => (
  <div>
    <label
      htmlFor={name}
      className="mb-2 block text-sm font-medium text-[#333333]"
    >
      {label}

      {required && (
        <span className="ml-1 text-[#C51F32]">*</span>
      )}
    </label>

    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]">
          {icon}
        </span>
      )}

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full rounded-lg border py-2.5 ${
          icon ? "pl-10" : "px-4"
        } pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#AAAAAA] focus:ring-1 ${
          error
            ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
            : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
        }`}
      />
    </div>

    {error && (
      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#C51F32]">
        <AlertCircle size={13} />
        {error}
      </p>
    )}
  </div>
);

/* ============================================================
   REUSABLE SELECT COMPONENT
============================================================ */

const Select = ({
  label,
  name,
  value,
  onChange,
  options,
  error,
  required = false,
}) => (
  <div>
    <label
      htmlFor={name}
      className="mb-2 block text-sm font-medium text-[#333333]"
    >
      {label}

      {required && (
        <span className="ml-1 text-[#C51F32]">*</span>
      )}
    </label>

    <select
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      className={`w-full rounded-lg border px-4 py-2.5 text-sm text-[#333333] outline-none transition focus:ring-1 ${
        error
          ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
          : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
      }`}
    >
      <option value="">Select {label}</option>

      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>

    {error && (
      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#C51F32]">
        <AlertCircle size={13} />
        {error}
      </p>
    )}
  </div>
);

export default EditEmployee;

