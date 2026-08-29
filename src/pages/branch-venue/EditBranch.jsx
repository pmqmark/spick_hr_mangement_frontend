import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Hash,
  MapPin,
  User,
  Phone,
  Save,
  X,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

// Temporary data
// Later this will come from the backend API
const branches = [
  {
    id: 1,
    name: "Kochi Branch",
    code: "KOC-001",
    address: "Kaloor, Kochi, Kerala",
    manager: "Anil Kumar",
    contact: "9876543210",
  },
  {
    id: 2,
    name: "Thrissur Branch",
    code: "TSR-001",
    address: "MG Road, Thrissur, Kerala",
    manager: "Rahul Kumar",
    contact: "9876543211",
  },
];

function EditBranch() {
  const navigate = useNavigate();
  const { id } = useParams();

  const branch = branches.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState(
    branch || {
      name: "",
      code: "",
      address: "",
      manager: "",
      contact: "",
    }
  );

  const [errors, setErrors] = useState({});

  // Branch not found
  if (!branch) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">

            <Building2
              size={48}
              className="mx-auto mb-4 text-gray-300"
            />

            <h2 className="text-xl font-semibold text-[#111111]">
              Branch Not Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              The branch you are trying to edit does not exist.
            </p>

            <button
              type="button"
              onClick={() => navigate("/branches")}
              className="mt-5 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
            >
              Back to Branches
            </button>

          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove error when user starts typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Branch name is required";
    }

    if (!formData.code.trim()) {
      newErrors.code = "Branch code is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Branch address is required";
    }

    if (!formData.manager.trim()) {
      newErrors.manager = "Branch manager is required";
    }

    if (!formData.contact.trim()) {
      newErrors.contact = "Contact number is required";
    } else if (!/^[0-9]{10}$/.test(formData.contact)) {
      newErrors.contact = "Enter a valid 10-digit contact number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Temporary frontend update
    // Backend API will be connected later
    console.log("Updated Branch:", {
      id: branch.id,
      ...formData,
    });

    alert("Branch updated successfully");

    navigate(`/branches/${branch.id}`);
  };

  return (
    <DashboardLayout>

      {/* =========================
          PAGE HEADER
      ========================= */}
      <div className="mb-6">

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate(`/branches/${branch.id}`)}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={18} />
          Back to Branch Details
        </button>

        <div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Edit Branch
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Update the branch information below.
          </p>
        </div>

      </div>

      {/* =========================
          EDIT FORM
      ========================= */}
      <div className="rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* Form Header */}
        <div className="border-b border-[#EEEEEE] px-5 py-4 sm:px-6">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <Building2 size={20} />
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Branch Information
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Modify the existing branch details.
              </p>
            </div>

          </div>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-5 sm:p-6"
        >

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Branch Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Branch Name
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <Building2
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter branch name"
                  className={`w-full rounded-lg border bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] ${
                    errors.name
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />

              </div>

              {errors.name && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Branch Code */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Branch Code
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <Hash
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="Enter branch code"
                  className={`w-full rounded-lg border bg-white py-3 pl-10 pr-4 text-sm uppercase outline-none transition focus:border-[#C51F32] ${
                    errors.code
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />

              </div>

              {errors.code && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.code}
                </p>
              )}
            </div>

            {/* Branch Manager */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Branch Manager
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="manager"
                  value={formData.manager}
                  onChange={handleChange}
                  placeholder="Enter branch manager"
                  className={`w-full rounded-lg border bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] ${
                    errors.manager
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />

              </div>

              {errors.manager && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.manager}
                </p>
              )}
            </div>

            {/* Contact */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Contact Number
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <Phone
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  maxLength={10}
                  placeholder="Enter contact number"
                  className={`w-full rounded-lg border bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] ${
                    errors.contact
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />

              </div>

              {errors.contact && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.contact}
                </p>
              )}
            </div>

            {/* Address */}
            <div className="md:col-span-2">

              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Branch Address
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <MapPin
                  size={18}
                  className="absolute left-3 top-3.5 text-gray-400"
                />

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Enter branch address"
                  className={`w-full resize-none rounded-lg border bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] ${
                    errors.address
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />

              </div>

              {errors.address && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.address}
                </p>
              )}

            </div>

          </div>

          {/* =========================
              FORM ACTIONS
          ========================= */}
          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#EEEEEE] pt-5 sm:flex-row sm:justify-end">

            {/* Cancel */}
            <button
              type="button"
              onClick={() =>
                navigate(`/branches/${branch.id}`)
              }
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              <X size={17} />
              Cancel
            </button>

            {/* Save */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
            >
              <Save size={17} />
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </DashboardLayout>
  );
}

export default EditBranch;