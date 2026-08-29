import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  User,
  Phone,
  Hash,
  Save,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

function AddBranch() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    branchName: "",
    branchCode: "",
    address: "",
    manager: "",
    contact: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.branchName.trim()) {
      newErrors.branchName = "Branch name is required";
    }

    if (!formData.branchCode.trim()) {
      newErrors.branchCode = "Branch code is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Temporary frontend submission
    console.log("Branch Data:", formData);

    alert("Branch created successfully!");

    navigate("/branches");
  };

  return (
    <DashboardLayout>

      {/* Page Header */}
      <div className="mb-6">

        <button
          type="button"
          onClick={() => navigate("/branches")}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-[#666666] transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={18} />
          Back to Branches
        </button>

        <div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Add Branch
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Create a new company branch and assign its manager.
          </p>
        </div>

      </div>

      {/* Form Card */}
      <div className="rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* Card Header */}
        <div className="border-b border-[#EEEEEE] px-5 py-4 sm:px-6">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <Building2 size={20} />
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Branch Information
              </h2>

              <p className="mt-0.5 text-xs text-[#777777]">
                Enter the basic information for this branch.
              </p>
            </div>

          </div>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">

            {/* Branch Name */}
            <div>
              <label
                htmlFor="branchName"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
                Branch Name
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <Building2
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  id="branchName"
                  name="branchName"
                  type="text"
                  value={formData.branchName}
                  onChange={handleChange}
                  placeholder="Enter branch name"
                  className={`w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#AAAAAA] focus:ring-1 ${
                    errors.branchName
                      ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
                      : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
                  }`}
                />

              </div>

              {errors.branchName && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.branchName}
                </p>
              )}
            </div>

            {/* Branch Code */}
            <div>
              <label
                htmlFor="branchCode"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
                Branch Code
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <Hash
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  id="branchCode"
                  name="branchCode"
                  type="text"
                  value={formData.branchCode}
                  onChange={handleChange}
                  placeholder="Example: KOC-001"
                  className={`w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm uppercase text-[#333333] outline-none transition placeholder:normal-case placeholder:text-[#AAAAAA] focus:ring-1 ${
                    errors.branchCode
                      ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
                      : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
                  }`}
                />

              </div>

              {errors.branchCode && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.branchCode}
                </p>
              )}
            </div>

            {/* Address */}
            <div className="sm:col-span-2">

              <label
                htmlFor="address"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
                Branch Address
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <MapPin
                  size={18}
                  className="absolute left-3 top-3 text-[#999999]"
                />

                <textarea
                  id="address"
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete branch address"
                  className={`w-full resize-none rounded-lg border py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#AAAAAA] focus:ring-1 ${
                    errors.address
                      ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
                      : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
                  }`}
                />

              </div>

              {errors.address && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.address}
                </p>
              )}

            </div>

            {/* Manager */}
            <div>

              <label
                htmlFor="manager"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
                Branch Manager
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  id="manager"
                  name="manager"
                  type="text"
                  value={formData.manager}
                  onChange={handleChange}
                  placeholder="Enter manager name"
                  className={`w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#AAAAAA] focus:ring-1 ${
                    errors.manager
                      ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
                      : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
                  }`}
                />

              </div>

              {errors.manager && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.manager}
                </p>
              )}

            </div>

            {/* Contact */}
            <div>

              <label
                htmlFor="contact"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
                Contact Number
                <span className="ml-1 text-[#C51F32]">*</span>
              </label>

              <div className="relative">

                <Phone
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  maxLength="10"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Enter 10-digit contact number"
                  className={`w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#AAAAAA] focus:ring-1 ${
                    errors.contact
                      ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
                      : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
                  }`}
                />

              </div>

              {errors.contact && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.contact}
                </p>
              )}

            </div>

          </div>

          {/* Form Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#EEEEEE] bg-[#FAFAFA] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">

            <button
              type="button"
              onClick={() => navigate("/branches")}
              className="rounded-lg border border-[#DDDDDD] bg-white px-5 py-2.5 text-sm font-medium text-[#555555] transition hover:bg-[#F5F5F5]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
            >
              <Save size={18} />
              Save Branch
            </button>

          </div>

        </form>

      </div>

    </DashboardLayout>
  );
}

export default AddBranch;